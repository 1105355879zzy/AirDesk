"""Read the bound display's Android battery service without changing its settings."""
from collections import deque

from backend.schemas import TabletBattery


def parse_battery(output: str | None) -> TabletBattery | None:
    if not output or 'UPDATES STOPPED' in output:
        return None
    fields = {}
    for line in output.splitlines():
        key, separator, value = line.partition(':')
        if separator:
            fields[key.strip()] = value.strip()
    try:
        level, scale = int(fields['level']), int(fields['scale'])
    except (KeyError, ValueError):
        return None
    if fields.get('present') == 'false' or scale <= 0 or not 0 <= level <= scale:
        return None

    # A USB data connection can appear as AC power. Neither one implies charging.
    sources = [fields.get(f'{name} powered') for name in ('AC', 'USB', 'Wireless', 'Dock')]
    powered = None
    if 'true' in sources:
        powered = True
    elif sources[:3] == ['false'] * 3 and sources[3] in ('false', None):
        powered = False
    try:
        tenths = int(fields['temperature'])
    except (KeyError, ValueError):
        tenths = None
    statuses = {'2': 'charging', '3': 'discharging', '4': 'not_charging', '5': 'full'}
    return TabletBattery(
        percent=round(level * 100 / scale), powered=powered,
        status=statuses.get(fields.get('status'), 'unknown'),
        temperature_c=tenths / 10 if tenths is not None and -500 <= tenths <= 1000 else None,
    )


class BatterySession:
    """A new USB session starts a new window, even when the same tablet returns."""
    def __init__(self) -> None:
        self.reading: TabletBattery | None = None
        self.next_poll = 0.0
        self._samples: deque[tuple[float, int]] = deque(maxlen=61)

    def record(self, output: str | None, now: float) -> None:
        before = self.reading
        self.reading = reading = parse_battery(output)
        if reading is None:
            self._samples.clear()
            return
        # USB data may stay connected while the tablet switches power source.
        if self._samples and (now - self._samples[-1][0] > 75 or
                              (before and before.powered != reading.powered)):
            self._samples.clear()
        self._samples.append((now, reading.percent))
        while now - self._samples[0][0] > 30 * 60:
            self._samples.popleft()
        start, percent = self._samples[0]
        if now - start >= 5 * 60:
            reading.trend_minutes = round((now - start) / 60)
            reading.start_percent = percent
            # Relative seconds preserve the actual spacing of changes, without
            # sending a new point for each identical reading.
            for at, level in self._samples:
                if not reading.level_history or level != reading.level_history[-1][1] or at == now:
                    reading.level_history.append((round(at - start), level))
