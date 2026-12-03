"""Maintain stable category numbers. Run before profiling the catalog and building SQLite."""
import argparse
import fcntl
import json
import os
import re
import subprocess
import tempfile
from collections import Counter
from pathlib import Path

PREFIXES = {
    "trees": "SM", "vehicles": "CL", "people": "RW", "props": "PJ", "weather": "TQ",
    "water": "ST", "animals": "DW", "buildings": "JZ", "roads": "DL",
}
LEDGER = "downloads/asset-numbers.json"
ID = re.compile(r"[A-Za-z0-9][A-Za-z0-9._-]*")
NUMBER = re.compile(r"([A-Z]{2})([0-9]{4})")


def unique_keys(pairs):
    result = {}
    for key, value in pairs:
        if key in result:
            raise ValueError(f"JSON 中有重复的键 {key}")
        result[key] = value
    return result


def decode(raw):
    return json.loads(raw, object_pairs_hook=unique_keys)


def valid_id(value):
    return (isinstance(value, str) and ID.fullmatch(value)
            and not value.isdigit() and not NUMBER.fullmatch(value.upper()))


def assignments(raw):
    data = decode(raw)
    if (not isinstance(data, dict) or type(data.get("schemaVersion")) is not int
            or data["schemaVersion"] != 1 or data.get("prefixes") != PREFIXES
            or not isinstance(data.get("assignments"), dict)):
        raise ValueError("号簿版本、前缀或 assignments 无效")
    used = set()
    for identifier, number in data["assignments"].items():
        match = NUMBER.fullmatch(number) if isinstance(number, str) else None
        if (not valid_id(identifier) or not match or match[1] not in PREFIXES.values()
                or match[2] == "0000" or number in used):
            raise ValueError(f"号簿编号无效或重复 {identifier} {number!r}")
        used.add(number)
    return data["assignments"]


def committed_ledger(repo):
    # A narrow publisher checkout may leave the worktree copy missing or stale.
    result = subprocess.run(["git", "-C", str(repo), "rev-parse", "--show-toplevel"],
                            capture_output=True)
    if result.returncode or Path(os.fsdecode(result.stdout).strip()).resolve() != repo:
        return None
    history = subprocess.run(["git", "-C", str(repo), "log", "-1", "--diff-filter=AM",
                              "--format=%H", "--", LEDGER], capture_output=True)
    if history.returncode:
        # A newly initialized repository has no commits.
        if subprocess.run(["git", "-C", str(repo), "rev-parse", "--verify", "HEAD"],
                          capture_output=True).returncode == 0:
            raise ValueError("无法读取 Git 号簿历史")
        return None
    revision = history.stdout.strip().decode()
    if revision:
        return subprocess.check_output(["git", "-C", str(repo), "show", revision + ":" + LEDGER])
    return None


def encode(obj):
    return (json.dumps(obj, ensure_ascii=False, indent=2) + "\n").encode()


def replace(path, raw):
    path.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
        try:
            handle.write(raw)
            handle.flush()
            os.fsync(handle.fileno())
            os.chmod(temporary, 0o644)
            os.replace(temporary, path)
        finally:
            temporary.unlink(missing_ok=True)


def maintain(repo, initialize=False, check=False, recover_from=None):
    repo = repo.resolve()
    fd = os.open(repo, os.O_RDONLY)
    try:
        fcntl.flock(fd, fcntl.LOCK_SH if check else fcntl.LOCK_EX)
        return _maintain(repo, initialize, check, recover_from)
    finally:
        os.close(fd)


def _maintain(repo, initialize, check, recover_from):
    catalog, ledger = repo / "catalog.json", repo / LEDGER
    records = decode(catalog.read_bytes())
    if not isinstance(records, list):
        raise ValueError("catalog.json 应为素材数组")
    on_disk = ledger.read_bytes() if ledger.exists() else None
    committed = committed_ledger(repo)
    if recover_from and on_disk is not None:
        raise ValueError("已有号簿，恢复操作只接受缺失的文件")
    if on_disk is None and recover_from is None:
        if committed or not initialize or any(isinstance(r, dict) and "number" in r for r in records):
            raise ValueError("缺少号簿。恢复 Git 最近号簿或使用 --recover-from；仅首次允许 --initialize")
    raw = Path(recover_from).read_bytes() if recover_from else on_disk
    numbers = assignments(raw) if raw is not None else {}
    if committed:
        for identifier, old in assignments(committed).items():
            if numbers.get(identifier) != old:
                raise ValueError(f"与已提交号簿冲突，含退库记录 {identifier} {old}")
    high = Counter()
    for number in numbers.values():
        high[number[:2]] = max(high[number[:2]], int(number[2:]))
    seen = set()
    allocated = []
    changed = 0
    for row in records:
        if not isinstance(row, dict) or not valid_id(row.get("id")):
            raise ValueError("素材英文 ID 无效或与编号冲突")
        identifier, category = row["id"], row.get("category")
        if identifier in seen or category not in PREFIXES:
            raise ValueError(f"重复 ID 或未登记的分类 {identifier} {category}")
        seen.add(identifier)
        prefix = PREFIXES[category]
        number = numbers.get(identifier)
        if number and number[:2] != prefix:
            raise ValueError(f"素材分类与历史编号冲突 {identifier} {number}")
        if "number" in row and (number is None or row["number"] != number):
            raise ValueError(f"素材和号簿的编号冲突 {identifier} {row['number']!r}")
        if number is None:
            high[prefix] += 1
            if high[prefix] > 9999:
                raise ValueError(f"类别 {category} 的四位号段已满")
            number = prefix + f"{high[prefix]:04d}"
            numbers[identifier] = number
            allocated.append(identifier)
        if "number" not in row:
            changed += 1
            row["number"] = number
    if check and (on_disk is None or allocated or changed):
        raise ValueError(f"号簿与目录尚未同步，待分号 {len(allocated)}，待写入目录 {changed}")
    if on_disk is None or allocated:
        replace(ledger, encode(dict(schemaVersion=1, prefixes=PREFIXES, assignments=numbers)))
    # Store the ledger first. An interruption can safely be retried against it.
    if changed:
        replace(catalog, encode(records))
    return dict(active=len(seen), retired=len(numbers) - len(seen), allocated=len(allocated),
                updated=changed, highWater=dict(high))


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--repo", type=Path, default=Path(__file__).resolve().parents[1])
    mode = parser.add_mutually_exclusive_group()
    mode.add_argument("--initialize", action="store_true", help="仅用于从未分过号的图鉴")
    mode.add_argument("--check", action="store_true", help="只读检查目录、号簿及当前分支历史")
    mode.add_argument("--recover-from", type=Path, help="用完整历史号簿恢复缺失的文件")
    args = parser.parse_args()
    try:
        print(json.dumps(maintain(args.repo, args.initialize, args.check, args.recover_from),
                         ensure_ascii=False))
    except (OSError, ValueError, subprocess.CalledProcessError) as error:
        parser.exit(1, f"{error}\n")
