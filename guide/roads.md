# 道路与地形 · 来源研究

## 2026-12-02 制作前核查

- 荷兰 Kadaster 发布的 BGT 记录道路、慢行道和步道等实物的平面边界。实读 wegdeel 的 GeoJSON，应使用活动记录及其原始面边界建立路面，保留局部来源编号与主管单位。OGC 服务标明 CC0 1.0。[服务与许可](https://api.pdok.nl/kadaster/bgt/ogc/v1?f=html&lang=en)
- 荷兰 PDOK 发布全国测绘正射影像。2024 年高分辨率公开影像地面采样为 8 cm。用同区域影像核对路缘、铺面颜色、路口标线。输出精度另记，放大影像不能产生新的实测细节。[官方数据说明](https://www.pdok.nl/-/nu-hoge-resolutie-luchtfoto-2024-bij-pdok)
- 瑞士联邦地形局的 swissALTI3D 提供去除地物的米制地面高程，SWISSIMAGE 提供测绘正射影像。STAC 下载以具体图幅、年度和原始文件为依据。在同一 LV95 坐标内裁取数据，保留平面、垂直比例及源高程。swisstopo 的 OGD 条款允许注明来源后再分发，包括商业用途。署名为 © swisstopo。[高程说明](https://www.swisstopo.admin.ch/en/height-model-swissalti3d) · [数据服务](https://data.geo.admin.ch/) · [使用条件](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices)
- Poly Haven 的单件元数据给出作者及实际覆盖尺寸，文件接口提供不同分辨率的颜色、OpenGL 法线和材质通道，以及上游校验值。近景拟使用实物路面及岩面的细部，按来源尺寸布置 UV。仅收录资产本身的图像通道。[素材许可 CC0](https://polyhaven.com/license) · [示例素材及作者](https://polyhaven.com/a/asphalt_02)

## 实际取数及制作

荷兰街段采用 BGT 有效记录的分类面，转换为 EPSG:28992，再与地形采样格求交、约束三角化。AHN 的源像元为 0.5 m，部分水面、桥面、遮蔽区存在空值。本次用邻近有效高程补缺，逐件清单中的 filled_fraction 记录的是整个矩形窗口的缺值比例。道路外形来自调查面；路缘倒角、分缝、井盖、灯具杆型和行车钢轨断面属于可编辑的重建细部。发布范围包括调查到的步道、慢行道、行车面、绿地和路侧附属地块。[BGT 官方许可 CC0 1.0](https://api.pdok.nl/kadaster/bgt/ogc/v1?f=html&lang=en) · [AHN 高程与许可 CC0 1.0](https://data.overheid.nl/en/dataset/47567-actueel-hoogtebestand-nederland--ahn--dtm)

荷兰道路使用固定图层 2024_orthoHR。影像版权归 Samenwerkingsverband Beeldmateriaal；来源分辨率为 8 cm。用局部亮度、宽度、长宽比筛选候选浅色路面标记，再用 BGT 行车面裁切。各纹理来自明示 CC0 的 Poly Haven 素材，应用覆盖尺寸根据各自官方 metadata 的毫米尺寸换算。每件 GLB 与清单内都保留署名；其源包附现场参考图及所用材质的作者、URL、许可和校验值。材质样本、街灯型号与减速、交通标记的重建均属于视觉近似。[2024 正射来源及 CC BY 4.0](https://www.pdok.nl/-/nu-hoge-resolutie-luchtfoto-2024-bij-pdok) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) · [Poly Haven 资产许可](https://polyhaven.com/license)

瑞士十件切片均以同地点同范围的 EPSG:2056 GeoTIFF 采样，0.5 m 高程格不作垂直夸张，0.1 m 输出格网的正射影像作底色。SWISSIMAGE 的标称像元随地区及原始航摄变化，0.1 m 输出格网不等于每处具备 0.1 m 原生光学细节。原色包含航摄日照与阴影。附加的米制细部法线和粗糙度属于通用地表材质，不能用于推断该点的岩性或积雪厚度。署名为 © swisstopo，源图幅年度、中央投影坐标和已裁切的精确范围随件保存。[SWISSIMAGE](https://www.swisstopo.admin.ch/en/orthoimage-swissimage-10) · [许可](https://www.swisstopo.admin.ch/en/terms-of-use-free-geodata-and-geoservices)

## 贴地近摄补充

在大范围测绘场景之外，另选三处硬质铺面及三处自然地表作独立的近摄模型。选用不同作者素材中的实物表面高度、颜色、OpenGL 法线和粗糙度，按各件物理尺寸重建。制作前实读上游 MaterialX 定义：displacementshader 的 scale 连接归一化位移图。制作时读取每件自身的定义与高度图，以局部曲率细分取样，按物件记入作者及 CC0 来源。该高度范围是上游渲染参数。[嵌石沥青实例](https://polyhaven.com/a/cobblestone_embedded_asphalt) · [原始文件接口](https://api.polyhaven.com/files/cobblestone_embedded_asphalt)

地形交付将整幅正射色彩分成 4 × 4 块，每块 1536 × 1536 像素，混入按实尺重复采样的细尺度表面明暗，并保留独立 2K 法线及材质通道。较细的输出纹素包含通用材质增强。荷兰街道的 previewXZ 记录选定的连续铺面位置，预览渲染时同时检查镜头遮挡。

## 首轮技术验收（26 件历史版本）

- 实际交付 26 个自包含 GLB，其中街区 10 件、瑞士实测地形 10 件、硬质近摄铺面与自然近摄地表各 3 件。全部标记为 derived。
- 逐件经 Khronos glTF Validator 检查，0 错误、0 警告。Three.js 重新读取 GLB 后，Chrome WebGL 各渲染 1000 × 720 全景及近景 WebP。逐项检查顶点指纹，各件几何独立，所有纹理均内嵌。
- 单件 7.08–31.01 MiB。全部交付模型与清单 SHA256 相符，26 个逐件源包通过 ZIP CRC 检查。完整数据见 [validation.json](../workflows/roads/source/validation.json)，可运行 [audit.py](../workflows/roads/source/audit.py) 复核。
- 此处验收涵盖数据来源、模型结构和本机 WebGL 实际画面。GTA VI 及全屋智能家居 App 的同机位视觉对照仍待总控或用户评定。航拍地形尤其受限于陡壁投影、植被阴影和原始年度；用于贴地特写时可使用 6 个独立近摄裁片。

从随附裁片恢复后，抽样重建达姆拉克街段、马特洪峰岩脊和嵌石沥青三件；重建 GLB 的 SHA256 均与交付清单完全一致。

## 近摄复核补采

四块航拍陡坡与林地的原始数据缺少侧向观测，近摄改选有侧面几何的独立岩体扫描。道路改用实物铸铁井盖网格、破损沥青的摄影测量多通道及路缘组合；Hofplein 的标线另按现场正射裁片校正。Poly Haven 的水井盖模型署名 Raunox，coast_rocks_05 署名 Rob Tuytel，rock_face_02 署名 Dario Barresi 和 Rico Cilliers，均采用 CC0。ambientCG 的 AsphaltDamage001 明示 Surface Photogrammetry，物理范围为 120 × 120 cm。其非矩形轮廓、裂口和骨料可由颜色、透明度及高度共同还原。组合的边界和安装做法在单件说明中注明。[水井盖](https://polyhaven.com/a/water_manhole_cover) · [海蚀岩](https://polyhaven.com/a/coast_rocks_05) · [岩壁](https://polyhaven.com/a/rock_face_02) · [路面破损](https://ambientcg.com/a/AsphaltDamage001) · [ambientCG 许可](https://docs.ambientcg.com/license/)

## 本轮分级与验收

当前公开清单收录 27 件。7 件沿用独立复核的近景推荐，5 件新增模型经制作侧方位及近景检查后列入推荐，等待独立复核；15 件保留中远景用途。[逐件分级及 SHA256](../workflows/roads/source/selection.json)

| 新增项 | 近景检查重点 | 来源 |
| --- | --- | --- |
| 给水井盖与开槽回填带 | 保留原井盖、井框和铭文；外围铺设新旧沥青及封边，井盖开口下设内腔 | [Raunox / Poly Haven](https://polyhaven.com/a/water_manhole_cover) |
| 碎裂沥青与分节路缘 | 坑裂位置依据 1.2 m 宽的实物高度场，分节缘石有侧壁、倒角与缝隙 | [ambientCG · AsphaltDamage001](https://ambientcg.com/a/AsphaltDamage001) |
| 铸铁路井与放射状石圈 | 实物井盖花纹、排水孔、锈色与碎边，外圈 19 块独立石材收口 | [ambientCG · ManholeCover009](https://ambientcg.com/a/ManholeCover009) |
| 潮间带层状礁台 | 原始三维网格保留顶面与侵蚀断边 | [Rob Tuytel / Poly Haven](https://polyhaven.com/a/coast_rocks_05) |
| 裂岩节理与立面 | 原始多面岩壁几何保留遮蔽、裂隙、转角和侧面颜色 | [Dario Barresi、Rico Cilliers / Poly Haven](https://polyhaven.com/a/rock_face_02) |

Hofplein 按 2024 正射裁片手工描出转向和直行箭头、弧形分隔线及可见虚线，地面漆使用实物沥青颗粒调制。修复后列入中远景。Matterhorn、Eiger、Creux、Morteratsch 四件旧高程切片因陡壁拉伸或植被阴影重影从公开清单撤下。

五件新增及一件修复均从最终 GLB 渲染了整件与近景，均通过 Khronos glTF Validator。另在独立工作目录恢复六个随附源包，以固定 MD5 校验配套素材，并复建全部六件，SHA256 逐件一致。完整在列模型为 27 个 GLB、54 张逐件预览与 27 个源包。[技术校验数据](../workflows/roads/source/validation.json)
