# 杭州湿地动物

这里包含十件杭州动物的全部生成源码。选题、名录页码和观察地点见 [LOCALITIES.md](LOCALITIES.md)。场景、姿态、季节与体长是作者的展示设定。程序仅在本地计算，几何和表面随 GLB 一起交付，米制、Y 轴向上、底部中心为放置原点。源码与生成资产采用 [MIT](LICENSE)。

## 重建一件

从空目录解压本目录的全部文件，安装 Python 3.12 和 NumPy 2.3.5。只有首次安装依赖需要网络。终端进入源码目录后执行下面两条命令。实际输出参数可换成任意绝对 GLB 路径。

```sh
python3 -m pip install numpy==2.3.5
python3 build_one.py animals-proc-hz-kingfisher "$(pwd)/../models/animals-proc-hz-kingfisher.glb"
```

`build_one.py` 只导入标准库，依次检测当前 Python、PATH 中的 python3.12 和 python3.11。若均未安装 NumPy，入口可调用 PATH 中的 Blender 或 /Applications/Blender.app/Contents/MacOS/Blender，由 Blender 所带 Python 执行。生成器会创建输出目录，使用固定种子 42。正式文件由 Python 3.12 和 NumPy 2.3.5 生成。

## 构造与预览

- `animals.py` 登记完整物种、尺度和机位。每种鸟的躯干、颈、头部使用独立解剖截面，另叠放飞羽、覆羽和尾羽。见 `birds.py`。
- `vertebrates.py` 构造松鼠的针毛与长尾、蛙的背褶和蹼、鲫的圆鳞及分叉尾鳍。`invertebrates.py` 构造绒螯蟹的前侧齿和钳掌，以及凤蝶的翅面、翅斑与尾突。
- `form.py` 和 `geometry.py` 是随包分发的局部造型和 GLB 写出工具。贴图、附肢和细纤维均由程序生成。
- `render.py` 在 Blender 5.2 中导入成品 GLB，使用 Cycles 摄影棚，输出全貌及另设机位的近摄 WebP，均为 1100 × 830。将成品放在源码同级的 models/ 后运行下式。Apple Metal 可在第二个分隔参数 `--` 后加入 `--metal`。摄影棚地面不随模型导出。

```sh
blender -b --factory-startup --python-exit-code 1 -P render.py -- animals-proc-hz-kingfisher
```

完整 ID 使用前缀 `animals-proc-hz-`，后接 little-egret、night-heron、mandarin、kingfisher、light-vented-bulbul、pallas-squirrel、pond-frog、crucian-carp、mitten-crab 或 common-mormon。
