# 杭州岸水近景 · 单件重建

十件自包含 GLB，米制、Y 向上。模型由本目录 Python 源码生成。选题依据来自地方规划、工程报告、政府发布和西溪湿地申报表。场地断面、植物分布、构造尺寸、水位与波纹为原创设计。逐件适用地点、季节和证据见[选题依据](选题依据.md)。代码与原创输出采用 [MIT](LICENSE)。

## 在空目录运行单件入口

复制本目录，使用 64 位 CPython 3.13，传入完整 ID 及绝对输出路径。输出的父目录会自动创建。

```sh
python3 build_one.py water-proc-hz-jiuxi-confluence "$PWD/output/jiuxi.glb"
```

启动入口只依赖 Python 标准库。生成器需要 NumPy、SciPy 和 Pillow，版本固定于 requirements.txt。首次缺少依赖时，入口建立用户缓存虚拟环境，下载公开软件包并校验下载的 wheel。依赖就绪后可离线生成。无需第三方模型、照片、点云、Blender 或私人目录。

## 放置

模型中心在局部水域附近，可按岸线方向旋转，将薄边与宿主地形衔接。木台护桩、浸没石阶、莲柄及泥床是真实网格，水面可从不同视角透看。钱塘潮头适用于一段局部波峰，长河全貌可接入宿主水面。GLB 固定一个水文时刻。使用环境光照或本地反射探针展示湿石、桩影与水面掠射高光。

## 批量出图与技术校验

批量脚本与出图脚本按本目录为工作目录。渲染可选 Node 20 以上、package.json 中固定的 three、playwright-core、gltf-validator 和 Chromium。渲染器读回最终 GLB，以 1200 × 900 输出全貌和近景 WebP，天空光与反射探针在程序内生成。

```sh
python3 -m venv .venv
. .venv/bin/activate
python3 -m pip install -r requirements.txt
python3 build_all.py
npm install
npx playwright-core install chromium
node render.mjs
node validate.mjs
```

可用 WATER_CHROME 选择系统 Chromium。单独出图示例为 `node render.mjs jiuxi-confluence`。Blender 可额外用 `blender --background --factory-startup --python-exit-code 2 --python blender_check.py` 核查导入与贴图打包。

## 源码索引

- catalogue.py 保存十个选题、地方来源、季节、表述范围与相机。
- wetland.py 构造西湖与西溪的莲蓬、柳根、秋芦、塘基和水口。
- canal.py 构造桥西河埠、小河护舷与钱塘潮头。
- hill.py 构造九溪溪床、茶坡雨蚀细沟及龙井泉池。
- shoreline.py、mesh.py 和 surfaces.py 提供米制网格、程序材质、嵌入式 GLB 输出与湿料处理。
