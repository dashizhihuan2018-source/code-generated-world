# 杭州天气 · 从源码重建

十件静态艺术模型分别表现杭州水面、山口、城市及园林中可以观察到的天气现象。模型、材料、纹理与体素均由本目录源码生成。逐件地方资料、季节、取景建议和基于资料所作的造型判断在 [选题记录](选题记录.md) 中。源码及原创资产使用 [MIT 许可](LICENSE)。

## 单件重建

系统入口使用 Python 3 标准库。安装 Blender 5.2.0（制作环境），启用随发行版提供的 glTF 2.0 导出器，并使用随附的 NumPy、mathutils 和 OpenVDB Python 绑定。将 blender 放在 PATH 中，macOS 也会自动查找标准应用目录。仅复制整个 source 目录即可离线运行。输出参数为绝对路径，父目录会自动创建，随机种子固定于各原型函数。

```sh
python3 build_one.py --help
python3 build_one.py weather-proc-hz-river-fog "$PWD/../models/weather-proc-hz-river-fog.vdb"
python3 build_one.py weather-proc-hz-lotus-dew "$PWD/../models/weather-proc-hz-lotus-dew.glb"
```

## 取景与导入

三个 VDB 保存名为 density 的标量网格，Z 向上，单位米。江面雾、谷云和雷雨单体的体素边长分别为 1.5、2.8 和 12 米。体积中心位于局部原点附近，场景中可按江面、山谷及云底高度移动。在 Blender 中导入 OpenVDB，将 density 接入体积散射材质。render.py 提供按光程调整的散射系数和方向光。网页端显示 VDB 需要体渲染器。江雾与山谷云预览含程序生成的参照江面、岸线或谷坡，由 landscape.py 构造，仅用于交代雾层贴近地表的位置。交付的 VDB 只含可移动的天气密度网格。

七个 GLB 使用米制、Y 向上和内嵌 PBR 材质。石板、瓦片、竹栏、叶片或绞线为各自模型的一部分。水滴、霜晶等局部采用实际尺寸，使用近摄相机观察，水与冰适合有环境反射的灯光。所有取景对象都直接从交付模型导入，预览使用 1120 × 800 全貌及另设机位的局部。

```sh
blender -b --factory-startup --python-exit-code 1 -P render.py -- ../models/weather-proc-hz-river-fog.vdb --output ../previews --samples 64
blender -b --factory-startup --python-exit-code 1 -P render.py -- ../models/weather-proc-hz-lotus-dew.glb --output ../previews --samples 64
```

Apple Silicon 设备可在渲染命令末尾追加 `--metal`。网格与体积的基础构造、噪声插值、微表面法线烘焙和渲染工具沿用自写工具。杭州形体由 skies.py、paving.py、rain.py、wire_glaze.py、foliage.py 与 cold.py 中的各自方程和生成函数构造。

## 本次交付核验

在 macOS 的 Blender 5.2.0 LTS 下，隔离复制本目录，使用各素材的 `build_one.py` 单件命令逐一重建。十件模型的 SHA-256 全部与 manifest.json 相符。七件 GLB 的三角形索引、坐标、内嵌缓冲与图像均已核对，未发现零面积三角形。三件 VDB 均可重新读入 density 网格，钱塘江雾、千岛湖谷云和雷雨单体分别有 252,962、484,936 和 1,053,925 个有效体素。
