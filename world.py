"""Download a model or rebuild it from its verified source kit. Python 3.9+."""
import argparse
from contextlib import contextmanager
import hashlib
import json
import re
from pathlib import Path
import shutil
import tempfile
import subprocess
import sys
import zipfile
from urllib.error import URLError
from urllib.parse import urljoin
from urllib.request import Request, urlopen

CATALOG = "https://dashizhihuan2018-source.github.io/code-generated-world/catalog.json"


@contextmanager
def request(url):
    try:
        response = urlopen(Request(url,headers={"User-Agent":"code-generated-world/3.0"}),timeout=180)
    except URLError:
        # Some standalone Python builds lack the macOS trust store. Use curl's
        # verified HTTPS transport and system certificate bundle when available.
        if not url.startswith("https://") or not shutil.which("curl"):
            raise
        with tempfile.TemporaryDirectory() as folder:
            output = Path(folder) / "download"
            subprocess.run(["curl","--proto","=https","--proto-redir","=https","-fLsS",
                            "--http1.1","--retry","2","--retry-all-errors","--connect-timeout","20","--speed-limit","256","--speed-time","120",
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
    return asset


def checksum(path):
    digest = hashlib.sha256()
    with path.open("rb") as reader:
        for chunk in iter(lambda: reader.read(1024 * 1024), b""):
            digest.update(chunk)
    return digest.hexdigest()


def fetch(asset_id, out="world-assets", catalog_url=CATALOG):
    asset = lookup(asset_id, catalog_url)
    root = Path(out)
    root.mkdir(parents=True, exist_ok=True)
    target = root / (asset["id"] + "." + asset["format"].lower())
    if not target.exists() or checksum(target)!=asset["hash"]:
        with tempfile.NamedTemporaryFile(dir=root,delete=False) as handle:
            temporary = Path(handle.name)
        try:
            with request(urljoin(catalog_url,asset["file"])) as response, temporary.open("wb") as writer:
                shutil.copyfileobj(response,writer)
            if checksum(temporary)!=asset["hash"]:
                raise ValueError("下载文件与清单哈希不一致")
            temporary.replace(target)
        finally:
            temporary.unlink(missing_ok=True)
    target.with_suffix(".json").write_text(json.dumps(asset,ensure_ascii=False,indent=2),encoding="utf-8")
    return target


def rebuild(asset_id, out="world-assets", catalog_url=CATALOG):
    """Run the versioned source recipe locally and write its output and attribution."""
    asset = lookup(asset_id, catalog_url)
    recipe = asset.get("generator")
    if not recipe:
        raise ValueError("此素材没有独立重建入口，已有模型可用普通下载命令获取")
    root = Path(out).resolve()
    root.mkdir(parents=True, exist_ok=True)
    target = root / (asset["id"] + "." + asset["format"].lower())
    with tempfile.TemporaryDirectory(dir=root, prefix=".world-build-") as work:
        work = Path(work)
        archive = work / "source.zip"
        with request(urljoin(catalog_url, recipe["archive"])) as stream, archive.open("wb") as writer:
            shutil.copyfileobj(stream, writer)
        if checksum(archive) != recipe["sha256"]:
            raise ValueError("生成器源码与目录指纹不一致")
        source = work / "source"
        source.mkdir()
        with zipfile.ZipFile(archive) as bundle:
            for member in bundle.infolist():
                full = (source / member.filename).resolve()
                if source not in full.parents:
                    raise ValueError("源码包含无效路径")
            bundle.extractall(source)
        if (source / "package-lock.json").is_file() and (source / "package.json").is_file():
            npm = shutil.which("npm")
            if not npm:
                raise RuntimeError("此源包需要 Node.js 和 npm，请安装后重试。")
            subprocess.run([npm, "ci", "--ignore-scripts", "--no-audit", "--no-fund", "--prefer-offline"],
                           cwd=source, check=True)
        output = work / target.name
        subprocess.run([sys.executable, str(source / "build_one.py"), recipe["id"], str(output)],
                       cwd=source, check=True)
        with output.open("rb") as reader:
            magic = reader.read(4)
        if magic != {"GLB": b"glTF", "VDB": b" BDV"}[asset["format"]]:
            raise ValueError("生成器输出格式错误")
        receipt = dict(asset, rebuiltSHA256=checksum(output))
        receipt_path = work / "receipt.json"
        receipt_path.write_text(json.dumps(receipt, ensure_ascii=False, indent=2), encoding="utf-8")
        output.replace(target)
        receipt_path.replace(target.with_suffix(".json"))
    return target


def add_to_blender(asset_id, out="world-assets", catalog_url=CATALOG):
    import bpy
    path = fetch(asset_id,out,catalog_url).resolve()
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
    options=parser.parse_args()
    operation = rebuild if options.rebuild else fetch
    print(operation(options.id,options.out,options.catalog))
