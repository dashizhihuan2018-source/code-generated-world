# 杭州水陆交通原型

`source/` 为完整、可独立复制的生成器。十件模型从参数曲面、放样、车削、扫掠和三角网格生成。文字由自绘笔画组成，嵌入纹理由函数生成。发布模型为静态 GLB。源码与生成资产均按随附 MIT 许可使用。

## 单件重建

在本目录执行。建模只用 Python 3 标准库，已用 Python 3.13.5 验证。输入为完整 ID 和目标文件路径，可离线运行。输出父目录会自动建立。

```sh
python3 build_one.py vehicles-proc-hz-pavilion-barge "$(pwd)/../models/vehicles-proc-hz-pavilion-barge.glb"
```

`python3 build_one.py --help` 列出所有 ID。每件的默认尺寸、材质和纹理种子固定。GLB 已嵌入全部材质资源。米制，Y 向上，车头和船艏朝 +Z；地面车辆的 Y=0 是接地面，船只的 Y=0 是设计水线。将船的原点放在水面高度即可看见合理吃水。

## 预览

Blender 5.2 LTS 为可选的预览依赖，建模命令本身无需 Blender。渲染脚本从实际 GLB 导入网格，配置摄影棚及单件机位，输出全景与近景各一张 1200 × 800 WebP。在本目录执行以下命令可自动定位 PATH 或 macOS 的 Blender。

```sh
BLENDER_BIN="$(command -v blender || echo /Applications/Blender.app/Contents/MacOS/Blender)"
"$BLENDER_BIN" -b --factory-startup --python-exit-code 1 -P render.py -- ../previews ../models/vehicles-proc-hz-pavilion-barge.glb
```

## 源码与取材

- `marine.py` 和 `streets.py` 描述六种船艇与四种地面车辆。龙舟和赛艇分别围绕多人横凳、单人滑座及各自的桨具建模。
- `geometry.py` 和 `components.py` 为自写几何、材质、轮组和座椅工具。`lettering.py` 收录车身和舷侧用字的笔画。
- `localities.py` 记录建模前确认的十项选题与出处。清单内的 `localNote` 说明证据范围；尺寸、船体线形、内装、配色和构件均为原创设计。季节指建议场景，可用于节庆、赛事和一般交通的场景选择。
