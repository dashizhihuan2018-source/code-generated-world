# 写实建筑采集研究

当前清单共 16 件。新增三座的门窗、檐口、墙面和四面视角见[近景增补](../workflows/buildings/source/近景增补.md)，各件许可见 [manifest.json](../catalog.json)。

2026-12-02。先调查开放城市模型与逐件发布的摄影测量模型。PLATEAU 提供带纹理的城市瓦片，单栋需要从街区切出，立面采样精度也随地段变化。本轮优先检查作者发布的单栋扫描，以原始作者的模型页核对来源、署名、再分发和改编许可。[PLATEAU 数据说明](https://docs.plateauview.mlit.go.jp/datasets/3d-tiles/)

Objaverse 1.0 可按 Sketchfab UID 查第三方模型的归档 GLB；仓库作者与作品作者分列，逐件核对作品页许可。优先采用允许商业再分发及修改的 CC BY 或 CC0。CC BY 要求随品署名、链接许可并标明改动。[Objaverse](https://objaverse.allenai.org/) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)

筛选重点是能看到门窗、屋面与墙面实拍材质的建筑，最终以实际 GLB 渲染决定是否收录。

## 首批采集结果

入选 12 件整栋建筑或院落与 1 件临街店面外立面，全部为外部实物模型。候选模型均先在四个方位查看；另行检查交付 GLB 的完整构图及近景。只含地坪、全景球、大片缺失背面的整栋建筑候选未计入整栋数。柏林店面的正面扫描适合贴街布置，已在名称与描述中注明可用范围。

| 模型 | 作者或供图署名 | 三角面 | 图像数 | MiB | 证据和源文件 |
| --- | --- | ---: | ---: | ---: | --- |
| 柏林弗里德里希斯海因店面 | Azad Balabanian | 97,118 | 5 | 12.89 | [作者作品页](https://sketchfab.com/3d-models/a-shop-in-friedrichshain-berlin-db31aa66748d4146b52def68294b86ee) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-147/db31aa66748d4146b52def68294b86ee.glb) |
| 斯蒂夫银器厂 | Katie Wolfe | 999,418 | 2 | 42.38 | [作者作品页](https://sketchfab.com/3d-models/stieff-silver-building-c39960f200064c9ea81eba58a45fd853) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-045/c39960f200064c9ea81eba58a45fd853.glb) |
| 奥博泽尔斯卡娅木车站 | Mikhail Volkov | 200,238 | 3 | 7.67 | [作者作品页](https://sketchfab.com/3d-models/eaf01bb74b5a47e59f1ab104ed2303c0) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-034/eaf01bb74b5a47e59f1ab104ed2303c0.glb) |
| 哈利科木风车 | Lassi Kaukonen | 572,790 | 3 | 24.74 | [作者作品页](https://sketchfab.com/3d-models/windmill-in-halikko-kreivinmaki-finland-2a43c8bd492d4d11ad73e1d3f7ccb58a) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-073/2a43c8bd492d4d11ad73e1d3f7ccb58a.glb) |
| 祖布尔尼采圣三小堂 | kubacpetr；地面摄影 matousekfoto | 500,000 | 5 | 19.18 | [作者作品页](https://sketchfab.com/3d-models/chapel-of-holy-trinity-in-zubrnice-51de2b1c040548458207f148b9aeba29) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-052/51de2b1c040548458207f148b9aeba29.glb) |
| 基日岛拉撒路木教堂 | Mikhail Volkov | 100,700 | 3 | 6.01 | [作者作品页](https://sketchfab.com/3d-models/church-of-resurrection-of-lazarus-kizhi-island-e0dac10c232044e7baef110f16226b10) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-132/e0dac10c232044e7baef110f16226b10.glb) |
| 小仓城天守 | AVATTA | 1,460,392 | 2 | 52.20 | [作者作品页](https://sketchfab.com/3d-models/kokura-castle-aba23531911c45439067a6e0aaccad07) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-095/aba23531911c45439067a6e0aaccad07.glb) |
| 克利夫顿公园阀门房 | Katie Wolfe | 894,676 | 2 | 51.75 | [作者作品页](https://sketchfab.com/3d-models/clifton-park-valve-house-4797800d83f74e07a97e5350639e26d1) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-109/4797800d83f74e07a97e5350639e26d1.glb) |
| 七英尺浅滩灯塔 | Katie Wolfe | 994,652 | 2 | 41.91 | [作者作品页](https://sketchfab.com/3d-models/seven-foot-knoll-lighthouse-949111fbde5b4564811cad303b09727c) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-073/949111fbde5b4564811cad303b09727c.glb) |
| 凯尔盖石砌宅邸 | Mark Walters | 999,999 | 1 | 43.28 | [作者作品页](https://sketchfab.com/3d-models/caer-gai-17th-c-house-llanuwchllyn-gwynedd-863fc5f0d4504a97a855a8d998659c3f) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-062/863fc5f0d4504a97a855a8d998659c3f.glb) |
| 霍尔比奇墓园礼拜堂 | JackMGlauser | 999,999 | 1 | 40.01 | [作者作品页](https://sketchfab.com/3d-models/holbeach-cemetery-chapel-lincolnshire-uk-11d45085a31d422cb2b28eb7328d989a) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-079/11d45085a31d422cb2b28eb7328d989a.glb) |
| 洛希萨里庄园 | Lassi Kaukonen | 663,533 | 3 | 27.87 | [作者作品页](https://sketchfab.com/3d-models/louhisaari-manor-in-askainen-finland-79a42fdf84bb4f739bca9da1c86f668f) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-058/79a42fdf84bb4f739bca9da1c86f668f.glb) |
| 卡托维兹老水塔 | Śląskogrametria（GLB 原署名 Z） | 932,678 | 2 | 39.19 | [作者作品页](https://sketchfab.com/3d-models/old-water-tower-katowice-5cffd03d87a141f0a97a8c6432e87b2a) · [归档 GLB](https://huggingface.co/datasets/allenai/objaverse/resolve/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/glbs/000-083/5cffd03d87a141f0a97a8c6432e87b2a.glb) |

## 获取、使用与署名

1. 目录入口为上一级的 `manifest.json`。每项的 `file`、`preview` 均相对于 public-kit 根目录。Web 客户端可将 `file` 交给 Three.js 的 GLTFLoader，Blender 可在「文件 → 导入 → glTF 2.0」中直接选择 GLB，导入后可编辑网格与内嵌材质。
2. 如需交付前的原文件，表格中的「归档 GLB」及清单的 `sourceDownload` 均指向 Objaverse 固定版本 `556637099bf4fa79ea7b239d0d9c328b8a2e9ac8`。作者作品页另有各自提供的版本和资料。采集时按同一作者作品 UID 对应归档文件，以固定版本 LFS 对象的 SHA-256 逐件核对。
3. 首批 13 件模型及其渲染图沿用作者的 CC BY 4.0。复用或再分发时保留原作者、作品名、来源链接、许可链接和改动说明。归档来源为 Matt Deitke 等人的 Objaverse，集合采用 ODC-By 1.0。[CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Objaverse 数据卡](https://huggingface.co/datasets/allenai/objaverse/blob/556637099bf4fa79ea7b239d0d9c328b8a2e9ac8/README.md) · [ODC-By 1.0](https://opendatacommons.org/licenses/by/1-0/)
4. 已在每个 GLB 添加 Y 向上的定位父节点，水平居中、最低点为零。带院落的原点对应整块场地。保留作者比例，绝对尺度未逐栋实测。几何、索引、UV 和嵌入图像的二进制块经逐字节比对。卡托维兹老水塔另将高光光泽度材质映射至核心 PBR；交付文件保留原署名 Z，并在清单中并列作者现名。作者附带的烘焙阴影及场地边缘按原采集范围保留。

## 图像与校验

[建筑总览](../workflows/buildings/source/建筑总览.webp) 使用成品实渲。每件另有 1000 × 720 WebP 预览。[近景抽查](../workflows/buildings/source/近景抽查.webp) 使用近距离正交机位，左上为柏林店面卷帘与玻璃门、右上为木车站窗框与山墙、左下为祖布尔尼采瓦顶、右下为基日岛木檐。

首批每件归档含 1 至 5 张 1024 × 1024 嵌入图像。归档版本的纹理像素全部保留；原作品可能另有更高分辨率版本。现场植物、玻璃边缘、遮挡处和远离拍摄点的屋面局部会出现软化或扫描破口。木车站的地面拍摄尤其影响屋脊，庄园和城堡单张纹理覆盖的范围较大。大幅贴墙特写与全屋智能家居 App 的实机同机位画质仍待对照，当前实测为 Three.js r180、桌面 Chrome 逐件加载与渲染。

逐件登记的交付字节、三角面、图像像素尺寸、世界包围盒、源文件 SHA-256、作者链接与修改项分别见 [交付校验](../workflows/buildings/source/交付校验.json) 和 [来源核对](../workflows/buildings/source/来源核对.json)。Khronos glTF Validator 的全部入选文件结果均为零错误、零警告。

[近景增补](../workflows/buildings/source/近景增补.md)
