# 浙江杭州 · 道路与地形

十件可直接导入的 GLB，每件对应杭州的一种岸线、街巷、交通节点或地形构造。各件以米建模，导出 Y 轴向上，纹理内嵌。地点和用途的证据见 [选题与一手资料](SOURCES.md)。断面尺寸、铺砌排列、排水构件与季相由作者拟定；良渚一件为工法展示模型。

## 单件重建

解压 source 目录即可生成。标准库入口接收完整素材 ID 与绝对 GLB 输出路径。输出目录会自动建立。所有几何、纹理、种子和材质数据均由本目录代码提供。

```sh
python3 build_one.py roads-proc-hz-canal-landing "$(pwd)/output/landing.glb"
```

重建需要 NumPy 2.3.4。入口自动查找 PATH 上的 Blender 和 macOS 的 /Applications/Blender.app，优先使用其随附 Python，再尝试运行入口的解释器。本批使用 Blender 5.2 随附的 Python 3.13。也可在 Python 3.11–3.13 虚拟环境中一次性安装依赖。

```sh
python3 -m venv .venv
. .venv/bin/activate
python -m pip install numpy==2.3.4
python build_one.py roads-proc-hz-jiuxi-ford "$(pwd)/output/ford.glb"
```

## 源码与成果

- catalog.py 登记十件的完整 ID、地点、来源、局部构造、季相、固定种子和两组机位。运行 python3 catalog.py 可查看全部条目。
- masonry.py 构造曲岸、巷道、船埠、海塘、候客带和石拱桥。terrain.py 构造茶园土径、溪石汀步、湿地塘埂和草裹泥剖面。
- toolkit.py 提供磨蚀石块、砾石、地形和水面等局部构件。geometry.py 写入 GLB 网格及切线，materials.py 从数值场生成色彩、法线、金属度与粗糙度贴图。
- 成品在同级 models 目录。预览位于 previews，每件一张全貌和一张近景。manifest.json 内保存逐件路径、地点依据、实际命令和 SHA-256。
- 生成源码及本批原创资产按 [MIT 许可](LICENSE) 提供。外部资料仅用于考证地点和构造类型。

## 可选的渲染与验证

在 source 同级建立 models，并以完整 ID 命名模型。使用 Node.js 22、Google Chrome 和以下公开 npm 依赖，实际载入成品 GLB，通过 Khronos glTF Validator 检查后渲染两张 1080 × 810 WebP。浏览器只连接本机临时渲染服务。

```sh
npm install --no-save --package-lock=false three@0.180.0 playwright@1.56.1 gltf-validator@2.0.0-dev.3.10
node preview.cjs
python3 -B verify.py --rebuild
```

verify.py 核对清单、来源字段、两张图片、模型指纹和内嵌资源。加 --rebuild 后把生成所需的八个 Python 文件复制到临时空目录，重建并逐字节比对全部正式 GLB。

## 成品自检

十件共 184.19 MiB，单件 13.19–27.35 MiB。十件均已从隔离源码重建并比对 SHA-256，glTF 格式检查为零错误、零警告。全组二十张成品实渲另合成上级目录的 contact.webp。
