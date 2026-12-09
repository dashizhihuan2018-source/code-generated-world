# 写实整树选材记录

2026-12-02 先核对 Poly Haven 的资产目录、逐件作者字段、glTF 与 Blender 文件清单，再选下表的完整树形。树干扫描、树桩、杉松幼苗与上游标为灌木的 Searsia 未列入。冷杉和松树原包收录多株，拆分时按自有网格及独立树形计件。所有选材适用 CC0 1.0，允许商业使用和再分发；作者与来源仍随件记录。[资产许可](https://polyhaven.com/license) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

| 原包 | 作者及工作 | 来源 |
| --- | --- | --- |
| Fir Tree 01 | Rob Tuytel 摄影，Rico Cilliers 建模 | [冷杉](https://polyhaven.com/a/fir_tree_01) |
| Pine Tree 01 | Rob Tuytel 摄影，Rico Cilliers 建模 | [松树](https://polyhaven.com/a/pine_tree_01) |
| Island Tree 01 | Rob Tuytel 扫描与处理，Rico Cilliers 清理与处理 | [海岛树一](https://polyhaven.com/a/island_tree_01) |
| Island Tree 02 | Rob Tuytel 扫描与处理，Rico Cilliers 清理与处理 | [海岛树二](https://polyhaven.com/a/island_tree_02) |
| Island Tree 03 | Rob Tuytel 扫描与处理，Rico Cilliers 清理与处理 | [海岛树三](https://polyhaven.com/a/island_tree_03) |
| Jacaranda Tree | Rico Cilliers 制作，Rob Tuytel 指导 | [蓝花楹](https://polyhaven.com/a/jacaranda_tree) |
| Tree Small 02 | Rico Cilliers 制作 | [非洲阔叶树](https://polyhaven.com/a/tree_small_02) |
| Quiver Tree 01 | James Ray Cock、Dario Barresi 摄影，Rico Cilliers 建模 | [箭袋树一](https://polyhaven.com/a/quiver_tree_01) |
| Quiver Tree 02 | Dario Barresi 摄影，Rico Cilliers 建模 | [箭袋树二](https://polyhaven.com/a/quiver_tree_02) |

下载从官方 files 接口选择 2K glTF 清单。按原文件 MD5 核对输入，检查叶片底色和独立透明贴图的实际连接后封装 GLB。

另查白桦候选。AlkaliDragon 的秋季白桦与 blend.file 的白桦原页标明 CC Attribution。Objaverse 的物件路径以 Sketchfab UID 对应原件。先检查此二件公开交换文件的网格、纹理与真实渲染，择优收录。[AlkaliDragon 的白桦](https://sketchfab.com/3d-models/birch-tree-c529315762d04ae5878daddf1cd5489c) · [blend.file 的白桦](https://sketchfab.com/3d-models/birch-tree-23a16e74154443d7b67149db31eee816)

## 成品与核验

最终收录 Poly Haven 的十三株和 blend.file 的白桦，共十四个独立 GLB。后者的原始交换文件内嵌作者、原页与 CC BY 4.0，原网格 1,218,999 个三角面，保留其完整几何。AlkaliDragon 的秋桦经试渲后未入选。原件使用及修改署名见[使用说明](../workflows/trees/source/使用说明.md)。

- 冷杉和松树的 A、B、C 来自上游各自独立的 LOD0 网格，每株单独保留枝形，移除原包陈列偏移。十一个涉及枝叶遮罩的 Poly Haven 文件分别将官方透明图合入底色 Alpha。冷杉 C 的原始主干缺少 UV，按主干高度和截面角补做圆柱展开，在跨接缝的三角面处分裂 UV。两株箭袋树以实体叶片形成轮廓。
- Poly Haven 成品保留 2048 × 2048 贴图，白桦沿用原交换件中的 1024 × 1024 贴图。保留底色、树皮法线和粗糙度。高密度网格按株优化，细节预算优先给树冠和近景枝干，保留 UV 和法线。成品采用 glTF 金属度／粗糙度材质，图像和几何全部内嵌。
- 十四个 GLB 均通过 Khronos glTF Validator 检查，零错误、零警告。逐件核对图像尺寸、遮罩材质的真实 Alpha 通道、法线贴图、面数与 SHA-256，记录见[核验数据](../workflows/trees/source/核验.json)。Blender 5.2 Cycles 从每件最终 GLB 分别渲染整株和近景。下方为同一批模型的对照图。[整株与近景总览](../workflows/trees/previews/overview.webp)
- 可编辑源文件的入口在清单中。Poly Haven 下载器用 Quiver Tree 02 实际下载并校验过完整 2K .blend 与所需外贴图。此包为单树近景资产；正式 App 场景、设备帧率和用户视觉验收由集成阶段检验。

[使用说明](../workflows/trees/source/使用说明.md)
