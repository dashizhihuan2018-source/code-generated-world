# 三维天气资产来源与处理记录

## 选源记录 · 2026-12-02

JangaFX 的 EmberGen 免费体积页面将 Cloud Pack 列为十个独立变体，并明确将该页免费的 VDB 模拟置于 CC0。采用前逐文件核对名称、内容、网格、字节摘要及实际渲染。上游作者列为 JangaFX。使用英文原始文件名作为追踪依据，中文标题描述可见外形。[发行页](https://jangafx.com/software/embergen/download/free-vdb-animations#asset-4) · [作者公布的下载入口](https://www.mediafire.com/file/879onggscuon7ew/CloudPackVDB.zip/file) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

可选镜像是 Tengpaz 在 Hugging Face 数据集保存的 CloudPackVDB。镜像用于交叉核对及下载，作者与使用权以 JangaFX 的原始声明为准。[固定快照的文件目录](https://huggingface.co/datasets/Tengpaz/worldrenderer-dataset-test/tree/debd1dd7ddce05b9732bbc52662a888d65ddbdc5/0031/CloudPackVDB)

Intel 的 30 个文件对应 5 个云形，各带不同分辨率和疏密版本；不能将 30 个文件视作 30 个独立模型。[ASWF 资产页](https://dpel.aswf.io/intel-cloud-library/)

降水拟采用独立雨幕与雪阵体积，分别核对具有可复用许可的三维数据或制作方法。归档时区分观测数据、模拟数据、作者制作的艺术效果。最终文件、适用尺度与出处以本目录 manifest 和下文验收为准。

降水选择 NOAA NEXRAD Level II 两次真实体扫。KHGX 2017-08-27 08:03:11 UTC 记录哈维影响休斯敦期间的雨带；KBUF 2022-11-18 12:04:15 UTC 记录伊利湖效应降雪期间的回波。利用体扫的方位、距离、仰角和反射率重建体积。反射率用作艺术密度代理，无法表达单个水滴或雪晶。[NOAA 数据开放声明](https://registry.opendata.aws/noaa-nexrad/) · [观测量定义](https://www.roc.noaa.gov/level-two-data-types.php) · [哈维事件](https://www.weather.gov/hgx/hurricaneharvey) · [布法罗冬季记录](https://www.weather.gov/media/buf/Winter_Summary_2022_23.pdf)

## 云形扩展

原包十组体素都属于团状积云家族。另以原包 01 号的三维密度作湍流细节，分别重构荚状层叠、浪花形云、纤丝卷云和下垂漏斗的三维密度包络。分类与轮廓参照 WMO；公开页面仅作形态依据，未使用其图片。这四件为艺术衍生。云体具有真实三维密度，未模拟产生这些云形的完整流体动力学。[荚状云](https://cloudatlas.wmo.int/en/clouds-species-lenticularis.html) · [浪花云](https://cloudatlas.wmo.int/en/clouds-supplementary-features-fluctus.html) · [卷云纤丝](https://cloudatlas.wmo.int/en/explanatory-remarks-and-special-clouds-cirrus.html) · [漏斗云分类](https://cloudatlas.wmo.int/en/cloud-classification-summary.html)

## 近景降水

近景另建可自包含导出的三维雨滴组、枝晶雪群。NASA GPM 对雨滴直径与外形的说明用于设定小滴近圆、大滴上圆下扁的连续轮廓。Kenneth Libbrecht 的雪晶图鉴用作六方对称、侧枝方向与毫米尺度参考。两项几何、场景和材质均由本项目制作，未取用照片或第三方网格。[雨滴](https://gpm.nasa.gov/science/anatomy-of-a-raindrop) · [雪晶](https://www.snowcrystals.com/guide/guide.html)

## 数据查验与交付

- **10 件直接收集**。发行页的 MediaFire 下载入口本次未取回归档。改取固定 Hugging Face 快照的 10 个原始 VDB，逐件与该快照的 Git LFS SHA-256 比对一致。每个文件均包含 EmberGen 元数据与名为 `density` 的 float 网格，保留原始字节。逐件源文件 URL、作者与 SHA-256 见 manifest。
- **4 件云形衍生**。原包 01 号提供实际三维密度样本，`shape_clouds.py` 取其内部体素以两档频率扰动不同的三维包络。4 个新文件各自具有可采样的内部密度。WMO 页面提供形态依据。
- **2 件雷达衍生**。以 MetPy 1.7.1 解码全部有效反射率径向，独立处理各仰角，按实际距离门和方位插值，再按波束高度插值至 350 × 350 × 140 米笛卡尔格点。高度为标准 4/3 地球半径近似。对体扫边缘和裁取区域做渐消。雷达回波仅表示水凝物后向散射，渲染密度映射、范围选择和渐消均属艺术处理。作者归 NOAA / NWS 观测与本项目重建。[MetPy 解码接口](https://unidata.github.io/MetPy/latest/api/generated/metpy.io.Level2File.html)
- **2 件原创近景模型**。100 枚真三维雨滴共用 6 种曲面，84 枚枝晶共用 5 种由主枝、侧枝、细枝构成的实体几何。保留米制比例和透射材质。分布密度、布光和景深为微距展示而设。

| 本地保留的原始雷达体扫 | SHA-256 |
| --- | --- |
| [KHGX20170827_080311_V06](https://unidata-nexrad-level2.s3.amazonaws.com/2017/08/27/KHGX/KHGX20170827_080311_V06) | `13f1496010541a5ec0343a7455e0b6b4f4f811c9b347c70dfe823a1fcd9d1c63` |
| [KBUF20221118_120415_V06](https://unidata-nexrad-level2.s3.amazonaws.com/2022/11/18/KBUF/KBUF20221118_120415_V06) | `b07e5975fe17e6fd77a1391db9953bc52f13d3649dcfa0a7db9ade36a9630e54` |

## 本地验收 · 2026-12-02

逐件复算全部 18 件主模型的 SHA-256，检查 ID 唯一、文件存在，所有预览均为 1200 × 800 的真实 Cycles WebP。单件最大 21,606,926 字节。逐一重新打开 18 份 Blender 场景。16 份体积场景均通过相对路径找到原始 VDB，并成功加载三维 density 网格；两件 GLB 在空场景中导入后分别恢复 100 和 84 个网格节点，均带 KHR_materials_transmission 并自包含缓冲区。

以 Chrome 的 WebGL 2 实际加载全部 16 个密度代理，逐件截图检测到非背景体积。另对原始积云、凝结漏斗与雪带三个代表件改变视角，验证轮廓确有变化。检查范围为本机 Blender、Chrome 和各自运行示例。与游戏成片或全屋智能家居 App 的同机位、同光照视觉评定须由集成方执行。
