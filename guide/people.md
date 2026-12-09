# 写实人物扫描的选件记录

2026-12-02。先核对作者作品页的具体授权，再通过 Allen Institute for AI 的 Objaverse 1.0 公开存档取回同一作品 UID 对应的 GLB。索引使用版本 `556637099bf4fa79ea7b239d0d9c328b8a2e9ac8`。数据库许可与每件模型的著作权许可分别核对。[Objaverse 项目说明](https://objaverse.allenai.org/docs/objaverse-1.0/) · [固定版本索引](https://huggingface.co/datasets/allenai/objaverse/tree/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8)

第一批核实了 deep3dstudio 自有摄影测量棚的四件 CC BY 作品，以及 goodrobot 发布的三个不同人物。deep3dstudio 的步行者条目说明使用 Canon 200D 阵列、约十万面与 UV 贴图，其模型 API 标明 CC BY 4.0。该作者其他作品中亦有非商业条款，因此逐件筛选。goodrobot 的两个 Solange 姿态只取一人。另核查扫描机构与拍摄者公开发布的全身人像。最终纳入的逐件作者、作品页、许可、来源文件和处理记录见本目录逐件清单。[步行者原作](https://sketchfab.com/3d-models/f9a8e3b108f04e998815593f78f163b1) · [步行者许可字段](https://api.sketchfab.com/v3/models/f9a8e3b108f04e998815593f78f163b1) · [布兰登坐姿原作](https://sketchfab.com/3d-models/d408d2c4b49f43e29f7f5913cced619c)

核对存档后，多项 Sketchfab 候选没有与其 UID 匹配的可下载文件。最终选用 Digital Reality Lab 发布的 HSRD-100。作者注明 100 个姿态由 10 位不同参与者完成，列出人像采集知情同意，明确许可商业使用、改编和再分发。按十个 Person ID 分别取一个姿态。模型包选择官方十万面级 LOD1，从原作几何和贴图转成 GLB。固定提交为 `9cc5e9c138dd310dc88c95c80e5db0a3ecb7971a`。[数据卡与作者许可](https://huggingface.co/datasets/digitalrealitylab/HSRD-100/blob/9cc5e9c138dd310dc88c95c80e5db0a3ecb7971a/README.md) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

另核查 Innerscene 的 MakeHuman/MPFB 坐姿、健身车骑姿人物及城市自行车，作品页均给出 CC0；骑姿作品说明骑手单独交付。只有能够取回三维文件并验证近景时才纳入。[骑姿人物](https://www.innerscene.com/tools/library/3d-parts/cyclist-on-a-spin-bike-3d-person-8ae68076) · [坐姿人物](https://www.innerscene.com/tools/library/3d-parts/perched-on-a-seat-edge-3d-person-seated-6fc97fbc) · [自行车](https://www.innerscene.com/tools/library/3d-parts/city-bicycle-58a2a324)

配坐姿人物选用 Kirill Sannikov 在 Poly Haven 发布的 Painted Wooden Stool，原凳高约 0.579 米，按人物提供的 0.549 米坐高调整。模型作者与 2K 材质可在资源页核对。[木凳原作](https://polyhaven.com/a/painted_wooden_stool) · [Poly Haven 资产许可](https://polyhaven.com/license)

## 完成交付

10 个不同 Person ID 各选一件；动作与配色以最终 GLB 的可见内容命名。个别上游姿态名称提到行李等道具，扫描文件只展现人体及衣物，目录文案按实物描述。两套 CC0 组合额外提供带车的骑手和带凳的坐姿人物，分别使用上游命名的 Morgan 和 Harper。每张预览均由交付的 GLB 在本地重新渲染。

所有成品通过 Khronos glTF Validator 2.0.0-dev.3.10，逐件 0 错误、0 警告。另用 Three.js GLTFLoader 在 Chrome 中加载每一件，检查落点、包围盒、三角面数和朝向。骑手合并时按原件坐姿调整车座、曲柄和握把；两件组合包为使用法线贴图的部位补齐 MikkTSpace 切线。[逐件文件与数据](../workflows/people/source/逐件来源与验证.json)

## 近景退回后的补采

审查意见逐件核对后，原十位扫描人物中八件适合全身近景。持杯通话者的双腕与纸杯边缘存在采集瑕疵，拉伸者的手与小腿在正视图互相遮挡。两件数字人组合已退回。补采优先查坐姿、携物和职业服装的真人摄影测量作品，并核对原作者下载许可。Artec 的 Eva 全身像与 Leo 举臂人体均由扫描方在作品页提供 OBJ 和 CC BY 4.0，作为可核验的独立候选。[Eva 全身像](https://www.artec3d.com/3d-models/full-body-scan) · [Leo 举臂人体](https://www.artec3d.com/3d-models/body-scan)

另核对 CODAME 发布的《Maya Seated》，作者在作品页说明由 ModBod 在预约拍摄中扫描，发布许可为 CC BY 4.0。Artec 两个 OBJ 压缩包内同时保留较早的 CC BY 3.0 Unported 许可通知，登记网页许可与包内通知两项。[Maya Seated](https://sketchfab.com/3d-models/95986e9684754b5fac873c4e88edbf94)

本轮纳入《Full body scan》与《Body scan》两个独立受拍者。分别用 12° 与 10° 的近正面机位查看全身，并独立对准面部与两手。格纹衬衫人物的原始扫描带木台，按台面实测法向扶正，去除木台并封闭鞋底；训练者沿用原扫描的 764,896 个三角面。两件均转换单位后按原比例放置。已从最终 GLB 读回，Khronos Validator 逐件 0 错误、0 警告。格纹衬衫人物的鞋底封口仍有一条未使用纹理坐标的信息提示。

坐姿候选 Maya 的手部贴图粘连，Ben 的扫描含大面积不完整房间，Will 的背面几何缺失。三者均在本地四面渲染后剔除。先前两件非扫描数字人已从清单及公开模型目录退回。当前 12 人中 8 件已有总控近景结论，2 件中远景、2 件新增近景待总控复审。
