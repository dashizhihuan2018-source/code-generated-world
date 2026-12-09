"""Build the portal catalog after uploading model assets to their category repositories."""
import argparse
from concurrent.futures import ThreadPoolExecutor
import hashlib
import json
from pathlib import Path
import re
import subprocess
import tempfile

from build_database import build
from category_storage import (
    CATEGORIES, MAX_OBJECT, MAX_REPOSITORY, OWNER, PORTAL, PUSH_BATCH,
    raw_ref, records_for, repository, rewrite, sha256,
)


def command(*args, cwd=None):
    return subprocess.check_output(args, cwd=cwd, text=True).strip()


def api(resource):
    return json.loads(command("gh", "api", resource))


def encoded(value):
    return (json.dumps(value, ensure_ascii=False, indent=2) + "\n").encode()


def file_refs(row):
    yield row["file"], row["hash"], row["bytes"]
    for level in (row.get("streetLOD") or {}).get("levels", []):
        yield level["file"], level["hash"], level["bytes"]
    recipe = row.get("generator") or {}
    if recipe:
        yield recipe["archive"], recipe["sha256"], None
    source = row.get("sourceArchive")
    if source and source != recipe.get("archive"):
        yield source, None, None


def migration_index(category, catalog, source):
    full = f"{OWNER}/{repository(category)}"
    revision = api(f"repos/{full}/git/ref/heads/main")["object"]["sha"]
    resource = f"repos/{full}/contents/catalogs/{source}.json?ref={revision}"
    mapping = json.loads(command("gh", "api", resource, "-H", "Accept: application/vnd.github.raw+json"))
    files = records_for(catalog, category, source)
    expected = {url: entry[0] for url, entry in files.items()}
    if mapping != expected:
        raise ValueError(f"分类远端索引与待迁目录不一致 {category}")
    tree = api(f"repos/{full}/git/trees/{revision}?recursive=1")
    if tree["truncated"]:
        raise ValueError(f"分类仓库的 Git 树响应不完整 {category}")
    sizes = {row["path"]: row["size"] for row in tree["tree"] if row["type"] == "blob"}
    for url, (path, _, _, size) in files.items():
        if path not in sizes or (size is not None and sizes[path] != size):
            raise ValueError(f"分类仓库的文件缺失或大小不符 {url}")
    return category, revision, mapping


def prepare_local(rows, asset_root):
    plans = {category: {} for category in CATEGORIES}
    for row in rows:
        category = row["category"]
        if category not in plans:
            raise ValueError(f"未知分类 {category}")
        for url, digest, size in file_refs(row):
            ref = raw_ref(url)
            if ref and ref[0] == repository(category):
                continue
            if not url.startswith("incoming/") or not re.fullmatch(r"incoming/[A-Za-z0-9][A-Za-z0-9_.-]*", url):
                raise ValueError(f"素材须引用本分类仓，或使用 incoming/<文件名> {url}")
            path = asset_root / category / Path(url).name
            if not path.is_file() or not path.resolve().is_relative_to(asset_root.resolve()):
                raise ValueError(f"找不到素材 {path}")
            actual_size = path.stat().st_size
            if actual_size <= 0 or actual_size > MAX_OBJECT or (size is not None and actual_size != size):
                raise ValueError(f"文件大小不符或超过 100 MiB {path}")
            actual_hash = sha256(path)
            if digest and actual_hash != digest:
                raise ValueError(f"素材 SHA-256 不符 {path}")
            plans[category][url] = (f"assets/{actual_hash[:20]}/{path.name}", path, actual_size)
    return plans


def stage_category(category, plan, rows):
    if not plan:
        return category, "", {}
    full = f"{OWNER}/{repository(category)}"
    existing = api(f"repos/{full}")["size"] * 1024
    git = ("git", "-c", "http.version=HTTP/1.1", "-c", "credential.helper=",
           "-c", "credential.helper=!gh auth git-credential")
    with tempfile.TemporaryDirectory(prefix=f"world-{category}-") as folder:
        checkout = Path(folder)

        def local(*args):
            return command(*git, *args, cwd=checkout)

        local("clone", "-q", "--depth=1", "--filter=blob:none", "--no-checkout",
              f"https://github.com/{full}.git", ".")
        local("read-tree", "HEAD")
        head = local("rev-parse", "HEAD")
        tree = api(f"repos/{full}/git/trees/{head}?recursive=1")
        if tree["truncated"]:
            raise ValueError(f"分类仓库的 Git 树响应不完整 {category}")
        contents = {entry["path"]: (entry["sha"], entry["size"])
                    for entry in tree["tree"] if entry["type"] == "blob"}
        new_files = {}
        for target, path, size in plan.values():
            blob = local("hash-object", "-w", str(path))
            if target not in contents:
                new_files[target] = (blob, size)
            elif contents[target] != (blob, size):
                raise ValueError(f"分类仓已有同名的不同文件 {target}")
        fields = ("number", "id", "name", "author", "license", "licenseUrl", "url", "sources", "origin")
        credits = [{key: row[key] for key in fields if key in row}
                   for row in rows if row["category"] == category]
        document = encoded(credits)
        fingerprint = hashlib.sha256(document).hexdigest()
        credit_path = f"catalogs/{fingerprint[:20]}-credits.json"
        if credit_path not in contents:
            credit_file = checkout / "credits.json"
            credit_file.write_bytes(document)
            new_files[credit_path] = (local("hash-object", "-w", str(credit_file)), len(document))
        tree_size = sum(size for _, size in contents.values())
        if max(existing, tree_size) + sum(size for _, size in new_files.values()) > MAX_REPOSITORY:
            raise ValueError(f"{category} 超过 5 GB 的入库阈值")
        size_in_batch = 0

        def commit_batch():
            local("commit", "-m", f"Publish verified {category} assets")
            local("push", "origin", "HEAD:main")

        for target, (blob, size) in new_files.items():
            local("update-index", "--add", "--cacheinfo", "100644", blob, target)
            size_in_batch += size
            if size_in_batch >= PUSH_BATCH:
                commit_batch()
                size_in_batch = 0
        if size_in_batch:
            commit_batch()
        revision = local("rev-parse", "HEAD")
    return category, revision, {url: entry[0] for url, entry in plan.items()}


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--portal", type=Path, default=Path(__file__).resolve().parents[1])
    mode = parser.add_mutually_exclusive_group(required=True)
    mode.add_argument("--migrate", metavar="CATALOG_COMMIT")
    mode.add_argument("--assets", type=Path, metavar="INCOMING_DIRECTORY")
    args = parser.parse_args()
    portal = args.portal.resolve()
    catalog = portal / "catalog.json"
    facts = portal / "downloads/model-facts.json"
    raw = catalog.read_bytes()
    rows = json.loads(raw)
    profiles = json.loads(facts.read_bytes())
    if profiles["catalog_sha256"] != hashlib.sha256(raw).hexdigest():
        raise ValueError("请先生成与待发布目录匹配的模型规格 JSON")
    for row in rows:
        spec = profiles["profiles"][row["id"]]
        if (spec["sha256"], spec["bytes"], spec["format"]) != (row["hash"], row["bytes"], row["format"]):
            raise ValueError(f"模型规格与目录不匹配 {row['id']}")
    if args.migrate:
        if not re.fullmatch(r"[0-9a-f]{40}", args.migrate):
            raise ValueError("迁移来源须为完整的提交 SHA")
        remote = api(f"repos/{OWNER}/{PORTAL}/contents/catalog.json?ref={args.migrate}")
        blob = hashlib.sha1(b"blob " + str(len(raw)).encode() + b"\0" + raw).hexdigest()
        if blob != remote["sha"]:
            raise ValueError("本地目录与已迁移提交不同")
        with ThreadPoolExecutor(max_workers=5) as pool:
            results = list(pool.map(lambda category: migration_index(category, rows, args.migrate), CATEGORIES))
    else:
        plans = prepare_local(rows, args.assets)
        with ThreadPoolExecutor(max_workers=3) as pool:
            results = list(pool.map(lambda category: stage_category(category, plans[category], rows), CATEGORIES))
    revisions = {category: revision for category, revision, _ in results}
    mappings = {category: mapping for category, _, mapping in results}
    updated = rewrite(catalog, revisions, mappings)
    for row in updated:
        for url, _, _ in file_refs(row):
            ref = raw_ref(url)
            if not ref or ref[0] != repository(row["category"]):
                raise ValueError(f"模型未路由到自己的分类仓库 {url}")
    catalog_data = encoded(updated)
    profiles["catalog_sha256"] = hashlib.sha256(catalog_data).hexdigest()
    with tempfile.TemporaryDirectory(dir=portal) as folder:
        stage = Path(folder)
        (stage / catalog.name).write_bytes(catalog_data)
        (stage / facts.name).write_bytes(encoded(profiles))
        build(stage / catalog.name, stage / "catalog.sqlite", stage / facts.name)
        for saved, target in ((catalog.name, catalog), (facts.name, facts), ("catalog.sqlite", facts.with_name("catalog.sqlite"))):
            (stage / saved).replace(target)
    print(json.dumps({category: revision for category, revision in revisions.items() if revision}, indent=2))


if __name__ == "__main__":
    main()
