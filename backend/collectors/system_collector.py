from __future__ import annotations

import asyncio
import csv
import math
import subprocess
import time

import psutil

from backend.schemas import SystemMetrics


class SystemCollector:
    def __init__(self, gpu_ttl: float = 2.0) -> None:
        self.gpu_ttl = gpu_ttl
        self._gpu: dict = {}
        self._expires = 0.0
        self._lock = asyncio.Lock()

    async def collect(self) -> SystemMetrics:
        memory = psutil.virtual_memory()
        cpu = psutil.cpu_percent(interval=None)
        async with self._lock:
            if time.monotonic() >= self._expires:
                self._gpu = await asyncio.to_thread(self._query_gpu)
                self._expires = time.monotonic() + self.gpu_ttl
        return SystemMetrics(
            cpu_percent=cpu, ram_percent=memory.percent,
            ram_used_gb=round((memory.total - memory.available) / 1024**3, 2),
            ram_total_gb=round(memory.total / 1024**3, 2), **self._gpu,
        )

    @staticmethod
    def _query_gpu() -> dict:
        try:
            result = subprocess.run(
                ['nvidia-smi', '--query-gpu=name,utilization.gpu,memory.used,memory.total,temperature.gpu',
                 '--format=csv,noheader,nounits'],
                capture_output=True, text=True, encoding='utf-8', errors='replace', check=True,
                timeout=2, creationflags=getattr(subprocess, 'CREATE_NO_WINDOW', 0),
            )
            row = next((r for r in csv.reader(result.stdout.splitlines(), skipinitialspace=True) if len(r) == 5), None)
        except (OSError, subprocess.SubprocessError, csv.Error):
            return {}
        if not row or not row[0].strip():
            return {}

        def number(value: str) -> float | None:
            try:
                parsed = float(value)
                return parsed if math.isfinite(parsed) else None
            except ValueError:
                return None

        util, used, total, temp = map(number, row[1:])
        return dict(gpu_available=True, gpu_name=row[0].strip(), gpu_percent=util,
                    vram_used_gb=round(used / 1024, 2) if used is not None else None,
                    vram_total_gb=round(total / 1024, 2) if total is not None else None,
                    gpu_temp_c=int(temp) if temp is not None else None)
