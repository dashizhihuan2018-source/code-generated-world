"""Download a model or rebuild it from its verified source kit. Python 3.9+."""
import argparse
from concurrent.futures import ThreadPoolExecutor
from contextlib import contextmanager
from http.client import HTTPException, parse_headers
import io
import hashlib
import json
import re
from pathlib import Path
import shutil
import stat
import tempfile
import subprocess
import sys
import zipfile
from urllib.error import HTTPError, URLError
from urllib.parse import urljoin, urlsplit
from urllib.request import Request, urlopen

CATALOG = "https://dashizhihuan2018-source.github.io/code-generated-world/catalog.json"


@contextmanager
def request(url, *, range_fallback=False):
    try:
        response = urlopen(Request(url,headers={"User-Agent":"code-generated-world/3.0"}),timeout=45 if range_fallback else 180)
    except URLError:
        # Some standalone Python builds lack the macOS trust store. Use curl's
        # verified HTTPS transport and system certificate bundle when available.
        if not url.startswith("https://") or not shutil.which("curl"):
            raise
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "download"
            retry_options = ["--retry", "0", "--max-time", "60"] if range_fallback else ["--retry", "2", "--retry-all-errors"]
            subprocess.run(["curl","--proto","=https","--proto-redir","=https","-fLsS",
                            "--http1.1",*retry_options,"--connect-timeout","20","--speed-limit","256","--speed-time","120",
                            "--output",str(output),"--",url],check=True)
            with output.open("rb") as stream:
                yield stream
    else:
        with response:
            yield response


def lookup(asset_id, catalog_url):
    if isinstance(asset_id, (int, float)) or (isinstance(asset_id, str) and re.fullmatch(r"[0-9]+", asset_id)):
        raise ValueError("素材编号需要类别前缀，例如 JZ0001")
    number = asset_id.upper() if isinstance(asset_id, str) and re.fullmatch(r"[A-Za-z]{2}[0-9]{4}", asset_id) else None
    with request(catalog_url) as response:
        catalog = json.load(response)
    key, value = ("number", number) if number else ("id", asset_id)
    asset = next((entry for entry in catalog if entry.get(key) == value), None)
    if not asset:
        raise ValueError(f"未找到素材 {asset_id}")
    if asset.get("authorization"):
        raise PermissionError("原创模型使用须联系南空授权 " + asset["authorization"])
    return asset


def checksum(path):
    digest = hashlib.sha256()
    with path.open("rb") as reader:
        for chunk in iter(lambda: reader.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


LOD_NAMES = ("detail", "street", "far")
# Public recipe commit used to build the four baked tree pairs in the catalogue.
BAKED_ASSET_REVISION = "262d768f3e3b8aee6b92190668bc8104e713b1a4"
BAKE_SOURCE = "https://dashizhihuan2018-source.github.io/code-generated-world/lod/trees/source/"
BAKE_HASHES = {
    "build_lod.py": "c5be1f3b0257d625425bc0d452e06336533260a95259d6ecf39b1cdef224d35e",
    "requirements.txt": "5e87809a3c09149455f93e7db3108a6e363840c775a249ac4e7c6e69d6feb7c5",
}


def select_level(asset, lod):
    if lod not in LOD_NAMES:
        raise ValueError(f"未知模型精度 {lod}，可选 detail、street、far")
    if lod == "detail":
        return asset
    levels = asset.get("streetLOD", {}).get("levels", [])
    level = next((entry for entry in levels if entry["lod"] == LOD_NAMES.index(lod)), None)
    if not level:
        available = ["detail"] + [name for idx, name in enumerate(LOD_NAMES[1:], 1)
                                  if any(entry["lod"] == idx for entry in levels)]
        raise ValueError(f"{asset.get('number') or asset['id']} 没有 {lod} 档，可用档位为 {', '.join(available)}")
    selected = dict(asset, lod=lod, masterSHA256=asset["hash"], file=level["file"],
                    hash=level["hash"], bytes=level["bytes"], drawnTriangles=level["drawnTriangles"])
    for field in ("triangles", "imageCount", "extensions"):
        selected.pop(field, None)  # These measurements describe the detail master.
    return selected


def model_name(asset, lod):
    suffix = "" if lod == "detail" else "-" + lod
    return asset["id"] + suffix + "." + asset["format"].lower()


MAX_SOURCE_BYTES = 800 * 1024 * 1024  # Source assembly applies the same archive and expansion limit.
RANGE_THRESHOLD = 8 * 1024 * 1024
RANGE_SIZE = 1 * 1024 * 1024
TRANSFER_ERRORS = (URLError, HTTPException, TimeoutError, ConnectionError, subprocess.CalledProcessError)


def check_range(status, headers, start, end, total):
    if status == 200:
        raise ValueError("服务器忽略了 Range 请求，无法分段下载。请稍后重试整包下载。")
    if status != 206:
        raise ValueError(f"分段请求需要 HTTP 206，服务器返回 {status}")
    if total is None:
        # The first-byte probe has no catalogue size. Bound its reported total before further GETs.
        match = re.fullmatch(r"bytes 0-0/([1-9][0-9]{0,9})", headers.get("Content-Range", ""))
        if not match or int(match[1]) > MAX_SOURCE_BYTES:
            raise ValueError("源码包的 Range 总长度缺失或超出可接受范围")
        total = int(match[1])
    expected = f"bytes {start}-{end}/{total}"
    if headers.get("Content-Range") != expected:
        raise ValueError(f"服务器返回的 Content-Range 不符，应为 {expected}")
    size = headers.get("Content-Length")
    if size is not None and size != str(end - start + 1):
        raise ValueError("分段 Content-Length 不符")
    if headers.get("Content-Encoding", "identity").lower() != "identity":
        raise ValueError("服务器更改了分段的内容编码")
    return total


def range_chunk(url, start, end, total):
    span = f"{start}-{end}"
    length = end - start + 1
    parts = urlsplit(url)
    # Separate immutable GitHub raw ranges in intermediary caches which omit Range from their key.
    if (parts.scheme == "https" and parts.hostname == "raw.githubusercontent.com" and not parts.query
            and re.fullmatch(r"/[^/]+/[^/]+/[0-9a-f]{40}/.+", parts.path)):
        url = parts._replace(query="world-range=" + span).geturl()
    headers = {"User-Agent":"code-generated-world/3.0", "Accept-Encoding":"identity", "Range":"bytes=" + span}
    try:
        response = urlopen(Request(url, headers=headers), timeout=45)
    except HTTPError as exc:
        if exc.code == 416:
            raise ValueError("服务器拒绝所需的 Range 范围，请检查目录大小并重试整包下载") from exc
        raise
    except URLError:
        if parts.scheme != "https" or not shutil.which("curl"):
            raise
        # Some Python installations need the OS certificate store supplied by curl.
        with tempfile.TemporaryDirectory() as folder:
            header_file, body = Path(folder) / "headers", Path(folder) / "chunk"
            args = ["curl", "--proto", "=https", "--proto-redir", "=https", "-sSL", "--http1.1",
                    "--connect-timeout", "15", "--max-time", "60", "--max-filesize", str(length),
                    "--range", span, "--header", "Accept-Encoding: identity", "--user-agent", headers["User-Agent"],
                    "--dump-header", str(header_file), "--output", str(body), "--", url]
            result = subprocess.run(args, capture_output=True)
            blocks = re.split(rb"\r?\n\r?\n", header_file.read_bytes()) if header_file.exists() else []
            responses = [b for b in blocks if b.startswith(b"HTTP/")]
            if result.returncode not in (0, 63):
                result.check_returncode()
            if responses:
                status_line, _, fields = responses[-1].partition(b"\n")
                status = int(status_line.split()[1])
                if status == 416:
                    raise ValueError("服务器拒绝所需的 Range 范围，请检查目录大小并重试整包下载")
                if status >= 500 or status in (408, 429):
                    raise ConnectionError(f"分段请求暂时失败 HTTP {status}")
                observed_total = check_range(status, parse_headers(io.BytesIO(fields)), start, end, total)
            result.check_returncode()
            if not responses:
                raise ValueError("服务器未返回可验证的 Range 响应头")
            chunk = body.read_bytes()
    else:
        with response:
            observed_total = check_range(response.status, response.headers, start, end, total)
            chunk = response.read(length + 1)
    if len(chunk) != length:
        raise ConnectionError(f"分段传输截断 {span}")
    return observed_total if total is None else chunk


def retry_range(url, start, end, total):
    for attempt in range(3):
        try:
            return range_chunk(url, start, end, total)
        except TRANSFER_ERRORS as error:
            if attempt == 2:
                raise RuntimeError(f"分段 {start}-{end} 连续三次传输失败") from error


def download_verified(url, path, expected, size=None, *, source_archive=False):
    if source_archive and (not isinstance(expected, str) or not re.fullmatch(r"[0-9a-f]{64}", expected)):
        raise ValueError("生成器源码缺少有效 SHA-256")
    if source_archive and size is not None and (type(size) is not int or not 0 < size <= MAX_SOURCE_BYTES):
        raise ValueError("源码包标注的大小无效")
    discover_size = source_archive and size is None
    can_segment = ((discover_size or (type(size) is int and size >= RANGE_THRESHOLD)) and isinstance(expected, str)
                   and re.fullmatch(r"[0-9a-f]{64}", expected) and urlsplit(url).scheme in ("http", "https"))
    verified = False
    with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
        temporary = Path(handle.name)
    try:
        with temporary.open("wb") as writer:
            try:
                with request(url, range_fallback=bool(can_segment)) as stream:
                    if source_archive:
                        while chunk := stream.read(1024 * 1024):
                            if writer.tell() + len(chunk) > MAX_SOURCE_BYTES:
                                raise ValueError("源码包超过可接受的大小")
                            writer.write(chunk)
                    else:
                        shutil.copyfileobj(stream, writer)
            except TRANSFER_ERRORS as err:
                permanent_http_error = isinstance(err, HTTPError) and err.code < 500 and err.code not in (408, 429)
                if not can_segment or permanent_http_error:
                    raise
                incomplete = True
            else:
                incomplete = can_segment and size is not None and writer.tell() < size
                if discover_size:
                    writer.flush()
                    verified = checksum(temporary) == expected
                    if not can_segment and not verified:
                        raise ValueError("生成器源码与目录指纹不一致")
                    incomplete = not verified
            if incomplete and discover_size:
                size = retry_range(url, 0, 0, None)
                if writer.tell() and writer.tell() >= size:
                    raise ValueError("生成器源码大小或指纹不符")
            if incomplete:
                # The partial full-file response has no validated byte range.
                writer.seek(0)
                writer.truncate()
                # Bound in-flight memory and bandwidth to three ranges; commit them in file order.
                with ThreadPoolExecutor(max_workers=3) as pool:
                    for batch in range(0, size, RANGE_SIZE * 3):
                        starts = range(batch, min(batch + RANGE_SIZE * 3, size), RANGE_SIZE)
                        futures = [pool.submit(retry_range, url, start, min(size, start + RANGE_SIZE) - 1, size)
                                   for start in starts]
                        for future in futures:
                            writer.write(future.result())
        if not verified and ((size is not None and temporary.stat().st_size != size) or checksum(temporary) != expected):
            raise ValueError(f"下载文件大小或指纹不符 {path.name}")
        temporary.replace(path)
    finally:
        temporary.unlink(missing_ok=True)


def bake_tree(master, selected, catalog_url, work, output):
    for name, expected in BAKE_HASHES.items():
        download_verified(urljoin(BAKE_SOURCE, name), work / name, expected)
    original = work / "master.glb"
    download_verified(urljoin(catalog_url, master["file"]), original, master["hash"], master.get("bytes"))
    requirements = work / "requirements.txt"
    verify = ("import importlib.metadata as m,sys; "
              "pkgs=(s.split('==') for s in open(sys.argv[1]).read().splitlines() if s.strip()); "
              "sys.exit(not all(m.version(k)==v for k,v in pkgs))")
    candidates = [sys.executable, shutil.which("python3.12")]
    for exe in dict.fromkeys(x for x in candidates if x):
        if subprocess.run([exe, "-c", verify, str(requirements)], capture_output=True).returncode == 0:
            runner = [exe]
            break
    else:
        if shutil.which("uv"):
            runner = ["uv", "run", "--no-project", "--python", "3.12",
                      "--with-requirements", str(requirements), "python"]
        else:
            # Keep recipe dependencies isolated from site-packages and Blender.
            exe = shutil.which("python3.12")
            if not exe:
                raise RuntimeError("树冠精简配方需要 Python 3.12 或 uv，请安装其一后重试。")
            environment = work / "venv"
            subprocess.run([exe, "-m", "venv", str(environment)], check=True)
            python = environment / ("Scripts/python.exe" if sys.platform == "win32" else "bin/python")
            subprocess.run([str(python), "-m", "pip", "install", "-r", str(requirements)], check=True)
            runner = [str(python)]
    subprocess.run([*runner, str(work / "build_lod.py"), str(original), str(output),
                    "--level", str(LOD_NAMES.index(selected["lod"]))], cwd=work, check=True)


def fetch(asset_id, out="world-assets", catalog_url=CATALOG, lod="detail"):
    asset = select_level(lookup(asset_id, catalog_url), lod)
    root = Path(out)
    root.mkdir(parents=True, exist_ok=True)
    target = root / model_name(asset, lod)
    if not target.exists() or checksum(target)!=asset["hash"]:
        download_verified(urljoin(catalog_url, asset["file"]), target, asset["hash"], asset.get("bytes"))
    with tempfile.NamedTemporaryFile(dir=root, mode="w", encoding="utf-8", delete=False) as sidecar:
        json.dump(asset, sidecar, ensure_ascii=False, indent=2)
    Path(sidecar.name).replace(target.with_suffix(".json"))
    return target


def run_kit(recipe, catalog_url, work, output, lod):
    archive = work / "source.zip"
    download_verified(urljoin(catalog_url, recipe["archive"]), archive, recipe["sha256"],
                      recipe.get("bytes"), source_archive=True)
    source = work / "source"
    source.mkdir()
    with zipfile.ZipFile(archive) as bundle:
        members = bundle.infolist()
        if sum(member.file_size for member in members) > MAX_SOURCE_BYTES:
            raise ValueError("源码解压体积超限")
        paths = set()
        for member in members:
            parts = member.filename.rstrip("/").split("/")
            full = (source / member.filename).resolve()
            if (source not in full.parents or full in paths or any(part in ("", ".", "..") for part in parts)
                    or "\\" in member.filename or ":" in member.filename
                    or stat.S_ISLNK(member.external_attr >> 16)):
                raise ValueError("源码包含无效、重复或链接路径")
            paths.add(full)
        bundle.extractall(source)
    if (source / "package-lock.json").is_file() and (source / "package.json").is_file():
        npm = shutil.which("npm")
        if not npm:
            raise RuntimeError("此源包需要 Node.js 和 npm，请安装后重试。")
        subprocess.run([npm, "ci", "--ignore-scripts", "--no-audit", "--no-fund", "--prefer-offline"],
                       cwd=source, check=True)
    extra = [] if lod == "detail" else ["--lod", lod]
    subprocess.run([sys.executable, str(source / "build_one.py"), recipe["id"], str(output), *extra],
                   cwd=source, check=True)


def rebuild(asset_id, out="world-assets", catalog_url=CATALOG, lod="detail"):
    """Run the versioned source recipe locally and write its output and attribution."""
    master = lookup(asset_id, catalog_url)
    asset = select_level(master, lod)
    use_bake = lod != "detail" and master.get("streetLOD", {}).get("revision") == BAKED_ASSET_REVISION
    recipe = asset.get("generator")
    if not recipe and not use_bake:
        raise ValueError("此素材没有独立重建入口，已有模型可用普通下载命令获取")
    root = Path(out).resolve()
    root.mkdir(parents=True, exist_ok=True)
    target = root / model_name(asset, lod)
    with tempfile.TemporaryDirectory(dir=root, prefix=".world-build-") as work:
        work = Path(work)
        output = work / target.name
        if use_bake:
            bake_tree(master, asset, catalog_url, work, output)
        else:
            run_kit(recipe, catalog_url, work, output, lod)
        with output.open("rb") as reader:
            magic = reader.read(4)
        if magic != {"GLB": b"glTF", "VDB": b" BDV"}[asset["format"]]:
            raise ValueError("生成器输出格式错误")
        rebuilt = checksum(output)
        if lod != "detail" and rebuilt != asset["hash"]:
            raise ValueError(f"{lod} 档重建指纹与目录不一致")
        receipt = dict(asset, rebuiltSHA256=rebuilt)
        receipt_path = work / "receipt.json"
        receipt_path.write_text(json.dumps(receipt, ensure_ascii=False, indent=2), encoding="utf-8")
        output.replace(target)
        receipt_path.replace(target.with_suffix(".json"))
    return target


def add_to_blender(asset_id, out="world-assets", catalog_url=CATALOG, lod="detail"):
    import bpy
    path = fetch(asset_id, out, catalog_url, lod=lod).resolve()
    if path.suffix == ".vdb":
        bpy.ops.object.volume_import(filepath=str(path))
        obj = bpy.context.object
        material = bpy.data.materials.new(obj.name + " · density")
        material.use_nodes = True
        tree = material.node_tree
        tree.nodes.clear()
        shader = tree.nodes.new("ShaderNodeVolumePrincipled")
        shader.inputs["Density Attribute"].default_value = "density"
        bpy.context.view_layer.update()
        shader.inputs["Density"].default_value = 300 / max(max(obj.dimensions), 1)
        shader.inputs["Anisotropy"].default_value = 0.25
        output = tree.nodes.new("ShaderNodeOutputMaterial")
        tree.links.new(shader.outputs["Volume"], output.inputs["Volume"])
        obj.data.materials.append(material)
    else:
        bpy.ops.import_scene.gltf(filepath=str(path))
    return path


if __name__ == "__main__":
    parser=argparse.ArgumentParser(description=__doc__)
    parser.add_argument("id",help="图鉴素材编号（如 JZ0001）或英文 ID")
    parser.add_argument("--out",default="world-assets")
    parser.add_argument("--catalog",default=CATALOG)
    parser.add_argument("--rebuild", action="store_true", help="运行此素材附带的已校验重建配方")
    parser.add_argument("--lod", choices=LOD_NAMES, default="detail", help="特写母本、街景或远景")
    options=parser.parse_args()
    operation = rebuild if options.rebuild else fetch
    try:
        print(operation(options.id, options.out, options.catalog, lod=options.lod))
    except ValueError as exc:
        parser.exit(2, f"{exc}\n")
