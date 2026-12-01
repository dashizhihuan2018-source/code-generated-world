"""Download one model with its attribution. Python 3.9+, no extra dependencies."""
import argparse
from contextlib import contextmanager
import hashlib
import json
from pathlib import Path
import shutil
import tempfile
import subprocess
from urllib.error import URLError
from urllib.parse import urljoin
from urllib.request import Request, urlopen

CATALOG = "https://dashizhihuan2018-source.github.io/code-generated-world/catalog.json"


@contextmanager
def request(url):
    try:
        response = urlopen(Request(url,headers={"User-Agent":"code-generated-world/2.0"}),timeout=180)
    except URLError:
        # Some standalone Python builds lack the macOS trust store. Use curl's
        # verified HTTPS transport and system certificate bundle when available.
        if not url.startswith("https://") or not shutil.which("curl"):
            raise
        with tempfile.TemporaryFile() as output:
            subprocess.run(["curl","--proto","=https","--proto-redir","=https","-fLsS",
                            "--retry","2","--max-time","180","--",url],stdout=output,check=True)
            output.seek(0)
            yield output
    else:
        with response:
            yield response


def fetch(asset_id, out="world-assets", catalog_url=CATALOG):
    with request(catalog_url) as response:
        catalog = json.load(response)
    asset = next((entry for entry in catalog if entry["id"] == asset_id), None)
    if not asset:
        raise ValueError("未找到素材 " + asset_id)
    root = Path(out)
    root.mkdir(parents=True, exist_ok=True)
    target = root / (asset_id + "." + asset["format"].lower())
    def checksum(path):
        digest = hashlib.sha256()
        with path.open("rb") as reader:
            for chunk in iter(lambda:reader.read(1024*1024),b""):
                digest.update(chunk)
        return digest.hexdigest()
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
    parser.add_argument("id",help="图鉴中的素材 ID")
    parser.add_argument("--out",default="world-assets")
    parser.add_argument("--catalog",default=CATALOG)
    options=parser.parse_args()
    print(fetch(options.id,options.out,options.catalog))
