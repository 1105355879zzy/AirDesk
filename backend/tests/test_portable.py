import json
from pathlib import Path

import pytest

from scripts.portable import migrate


@pytest.mark.parametrize("prefix", ["", "_internal/"])
def test_migration_preserves_only_user_records_in_fresh_copy(tmp_path, prefix):
    root = tmp_path / "旧版 AirDesk"
    old = root / (prefix + "backend/.cache")
    old.mkdir(parents=True)
    target = tmp_path / "新 副本/_internal/backend/.cache"
    (old / "daily_stats.json").write_text('{"minutes": 25}')
    (old / "usb_device.json").write_text('{"bound_serial":"PAD"}')
    (old / "settings.json").write_text('{"eco":true}')
    (old / "lan_pin.txt").write_text("ignored")
    backup = old / "tablet_eco_backup.json"
    backup.write_text('{"PAD":{}}')
    with pytest.raises(ValueError, match="待恢复"):
        migrate(root, target)
    assert not target.exists()
    backup.write_text("{}")
    assert set(migrate(root, target)) == {"daily_stats.json", "usb_device.json", "settings.json"}
    assert sorted(p.name for p in target.iterdir()) == ["daily_stats.json", "settings.json", "usb_device.json"]
    for item in target.iterdir():
        assert item.read_bytes() == (old / item.name).read_bytes()
    (target / "settings.json").write_text('{"eco":false}')
    with pytest.raises(ValueError, match="已存在"):
        migrate(root, target)
    assert not json.loads((target / "settings.json").read_text())["eco"]
    assert json.loads((old / "settings.json").read_text())["eco"]


def test_corrupt_record_leaves_migration_destination_untouched(tmp_path):
    old = tmp_path / "backend/.cache"
    old.mkdir(parents=True)
    (old / "settings.json").write_text("{}")
    (old / "daily_stats.json").write_text("{")
    target = tmp_path / "new/backend/.cache"
    with pytest.raises(ValueError):
        migrate(tmp_path, target)
    assert not target.exists()


@pytest.mark.parametrize("other_launch", [False, True])
def test_migration_after_temporary_lock_respects_competing_launch(tmp_path, monkeypatch, other_launch):
    old = tmp_path / "backend/.cache"
    old.mkdir(parents=True)
    (old / "settings.json").write_text('{"eco":true}')
    target = tmp_path / "new/backend/.cache"
    rename = Path.rename
    locked = True

    def briefly_busy(stage, dest):
        nonlocal locked
        if dest == target and locked:
            locked = False
            assert not dest.exists()
            if other_launch:
                dest.mkdir()
                (dest / "settings.json").write_text('{"eco":false}')
            raise PermissionError("temporary lock")
        return rename(stage, dest)

    monkeypatch.setattr(Path, "rename", briefly_busy)
    if other_launch:
        with pytest.raises(ValueError, match="已存在"):
            migrate(tmp_path, target)
    else:
        assert migrate(tmp_path, target) == ["settings.json"]
    assert json.loads((target / "settings.json").read_text())["eco"] is not other_launch
    assert json.loads((old / "settings.json").read_text())["eco"]
