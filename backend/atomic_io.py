from __future__ import annotations

import os
import time
from pathlib import Path


def atomic_replace(src: Path | str, dst: Path | str, *, retries: int = 6, base_delay: float = 0.015) -> None:
    """Atomically replace dst, allowing transient Windows file locks to clear."""
    delay = min(base_delay, 0.2)
    for attempt in range(max(0, retries) + 1):
        try:
            os.replace(src, dst)
            return
        except PermissionError:
            if attempt >= retries:
                raise
            time.sleep(delay)
            delay = min(delay * 2, 0.2)
