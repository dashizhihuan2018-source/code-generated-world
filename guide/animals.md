# 动物近景资产研究记录

当前主清单和独立美术退回后的改动见[补采记录](../workflows/animals/source/补采研究.md)。下文保留首轮十二件交付时的记录。

2026-12-02。优先寻找已公开的整只动物数字化模型，覆盖不同体型、体表和类群。Smithsonian 的开放模型需要逐件确认对象是完整动物及图像使用权限。九州大学的生物多样性数字标本与博物馆摄影测量馆藏提供了更多带实物表色的候选。

使用 Sketchfab 发布者的单件作品记录核实名称、作者、许可、描述、三角面数和图像情况。部分自然史馆藏作品限制商业用途或修改，例如 Horniman Museum 的金雕和 Wargo Nature Center 馆藏的短耳鸮，两者排除。本批优先采用 CC BY 或 CC0；从原作者授权发布页对应到 Allen Institute for AI 的 Objaverse 公开 GLB 分发索引，按相同作品 UID 匹配。分发库的整体说明仅用于定位文件，单件许可取自发布者作品记录。

## 逐件交付

| 资产 | 作者或馆藏 | 三角面 | GLB（MiB） | 单件许可与作品记录 |
| --- | --- | ---: | ---: | --- |
| 蓝松鸦 | Kat Jarvinen / RISD Nature Lab | 1,000,000 | 35.80 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/blue-jay-6408ce75336142c09e5069145b66180b) |
| 猩红比蓝雀 | RISD Nature Lab | 500,000 | 52.35 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/scarlet-tanager-1b850768909c4d5487f2a0c6eec1a49b) |
| 黑刺尾鬣蜥 | RISD Nature Lab | 999,862 | 29.41 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/spiny-tailed-iguana-a0c89ae010d044e0b1d4a6ae3ceafd12) |
| 杰克逊变色龙 | RISD Nature Lab | 717,916 | 23.43 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/jacksons-chameleon-695e5d1b11794acca685c1e86a29d35f) |
| 拟鳄龟 | RISD Nature Lab | 1,000,000 | 29.54 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/snapping-turtle-794f3bd346d04b1ea13ea33ed1a02e16) |
| 小蓝企鹅 | Auckland Museum | 318,670 | 10.37 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/little-blue-penguin-korora-8a58020139cf43bc821bfdfa01e13208) |
| 帝王蝶 | Maureen Saverot / University Libraries at Virginia Tech, Department of Entomology | 304,715 | 10.49 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/monarch-butterfly-3a5fc9a496cb402297ffdb6700d2ab60) |
| 虎纹凤蝶 | Maureen Saverot / University Libraries at Virginia Tech, Department of Entomology | 149,520 | 6.62 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/tiger-swallowtail-4119ac2975e84a659f164b37025c558e) |
| 幼鸭 | Kevin N. Murphy | 98,588 | 7.53 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/taxidermy-duckling-644f39cf68eb4e8f9ecb8eaff78dd7e7) |
| 王蟹 | Auckland Museum | 257,164 | 9.92 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/king-crab-ba482cf822e84d11950924b79ea8ed5b) |
| 肯尼亚巨人巴布蛛 | Auckland Museum | 239,276 | 8.23 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/king-baboon-tarantula-92c84c9dac9043ee81e87173e2ee0381) |
| 休憩的家犬 | sm_sahil | 12,257 | 0.73 | [CC BY 4.0 · 作品页](https://sketchfab.com/3d-models/dog-sleeping-on-a-mat-photoscan-c2e5e7c13e3f453aac2519a652995e2d) |

## 使用与署名

将 `models/` 中任一 GLB 拖入 Blender、支持 glTF 2.0 的编辑器，或用 Three.js 的 GLTFLoader 加载。原点位于模型底部中心，Y 向上。每件最大展示尺寸见[逐件来源](../workflows/animals/source/sources.json)，单位为米，均为布景估值。馆藏小枝与底座计入包围盒。每件预览为交付 GLB 在 Chrome / Three.js 中实际渲染的 1120 × 780 WebP。

模型采用 [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)。使用时注明作品名、作者、作品页、许可链接和修改说明。[逐件来源](../workflows/animals/source/sources.json) 包含原作者作品页、原分发 GLB 下载链接、源 SHA-256、文件内嵌署名、三角面数与纹理尺寸；下载的标准 GLB 可直接在 Blender 中编辑。

修改说明：统一坐标、展示尺寸和放置原点，合并静态网格，保留源纹理像素。小蓝企鹅、幼鸭、王蟹和捕鸟蛛由旧版高光工作流转成标准 PBR；幼鸭增加了法线贴图切线。家犬仅保留 sm_sahil 的犬体和对应实拍纹理，移除了第三方地毯、独立覆盖物及其图像数据。鸟类和蜥蜴等馆藏标本保留其原有栖枝或底座。

## 验证与取舍

十二个 GLB 均以 Khronos glTF Validator 独立检查，结果为零错误、零警告，并已在 Chrome / Three.js 中加载渲染。逐件复核了许可、作者、交付 SHA-256、内嵌图像、底部接地和可读 WebP。每件小于 75 MiB；全部交付图像保留分发文件原有的 1024 × 1024 像素，未插值放大。模型为静态，未做人类美术等级验收。

实读后排除仅有骨骼的水獭、限非商业使用的东京馆藏黇鹿、只有头肩的鹿标本、无真实表色的犬及鹿雕塑，以及描述的使用条件与许可标签不一致的金色箭毒蛙。另一件 ZBrush 全身鹿的实际近景中肩颈有明显接缝、毛色过于平滑，也未计入。

[补采研究](../workflows/animals/source/补采研究.md)
