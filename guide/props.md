# 街道配景选材与来源研究

2026-12-02，在下载模型前核对 Poly Haven 模型目录中的作者、材质、使用痕迹标签和尺寸。下表尺寸按上游目录的宽、深、高顺序，由毫米换算为米；若上游场景含多件并排展示，此尺寸可能包含整个场景。成品尺寸另见验收表。

Poly Haven 将模型及其贴图以 CC0 1.0 提供，允许修改、商业使用及再次分发。预览由本包成品自行渲染。 [官方资产许可](https://polyhaven.com/license) · [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/)

| 上游原件及证据 | 作者 | 上游尺寸（米） | 表面状态及选材理由 |
| --- | --- | --- | --- |
| [Painted Wooden Bench](https://polyhaven.com/a/painted_wooden_bench) | Kirill Sannikov | 1.16 × 0.50 × 0.89 | 旧漆与露木边缘适合观察近景表面变化。 |
| [Street Lamp 01](https://polyhaven.com/a/street_lamp_01) | Josh Dean | 0.70 × 0.39 × 3.87 | 风化金属与灯罩适合街缘纵向构图。 |
| [Fire Hydrant](https://polyhaven.com/a/fire_hydrant) | Gonçalo Felício | 0.87 × 0.32 × 0.80 | 有独立旧化纹理，可检查漆面和铸件细节。 |
| [Concrete Road Barrier](https://polyhaven.com/a/concrete_road_barrier) | Amal Kumar | 1.55 × 0.64 × 0.84 | 混凝土与金属的风化边缘适合车道分隔。 |
| [Korean Public Payphone 01](https://polyhaven.com/a/korean_public_payphone_01) | UM JOORIN | 0.40 × 0.30 × 0.74 | 旧金属、塑料和操作面板可作为街墙近景。 |
| [Metal Trash Can](https://polyhaven.com/a/metal_trash_can) | GurJas Studios | 1.85 × 0.56 × 0.91 | 锈蚀金属适合街巷服务区。 |
| [Water Manhole Cover](https://polyhaven.com/a/water_manhole_cover) | Raunox | 0.69 × 0.69 × 0.07 | 风化铸铁与浮雕纹样适合作道路近景。 |
| [Utility Box 01](https://polyhaven.com/a/utility_box_01) | James Ray Cock | 0.52 × 0.43 × 1.12 | 风化金属外壳适合人行道市政设施。 |
| [Planter Box 01](https://polyhaven.com/a/planter_box_01) | James Ray Cock | 0.91 × 0.41 × 0.42 | 风化木面适合沿街花池。 |
| [Standing Chalkboard 01](https://polyhaven.com/a/standing_chalkboard_01) | ParzivalCG | 0.92 × 0.76 × 1.51 | 磨损木框与板面适合店前入口。 |

优先选原厂 2K glTF、网格与 PBR 贴图。下载后按上游逐文件 MD5 验证，检查并排变体与 LOD，再以单件 GLB 交付。

候车亭另行核对，以覆盖原任务中的站亭。Grab3D 的 Urban Street Kit 将其玻璃候车亭标为 CC0、2K PBR 和 10,972 个三角面。下载后还须检查实际文件中的贴图、作者证据与近景外观，再决定是否收录。 [候车亭模型页](https://grab3d.com/models/city/bus-stop-shelter/)

近景复核时，原先入选的旧漆木凳是短靠背箱式结构，只有 630 个三角面。正式长椅改取 Stuart Attenborrow 的 Modular Street Seating。作者制作的风化钢木组件有独立的支承和坐靠结构，材质与公共步道更相符。核对作者与 CC0 许可后再取原厂 2K 文件。 [作者与模型](https://polyhaven.com/a/modular_street_seating) · [许可](https://polyhaven.com/license)

候车亭原件的根节点将制作者标为 Grab3D。实文件有 10,972 个三角面，木条椅和钢架各有独立 2K 颜色、法线及金属度/粗糙度图。玻璃、丝印及灯箱有独立材质。保留原材质与网格，在灯箱增加原创虚构公交线路图；线路、站点和时刻仅供场景布置。上游将其归入 Lightweight 系列。 [作者与下载](https://grab3d.com/models/city/bus-stop-shelter/) · [官方 CC0 许可](https://grab3d.com/license/)

最终入选十件 Poly Haven 物品与一件 Grab3D 候车亭。街灯用原厂 2K 遮罩补入玻璃颜色图的 Alpha 通道；消防栓和垃圾桶仅取旧化版本，垃圾桶盖按原件斜靠放置。钢木长椅取完整直段，剔除相邻无靠背座面、相邻托架和备用连接件。源包仍保留作者的完整场景。原始几何和贴图来自不同作者，采用扫描、手工建模或烘焙的具体采集方式以各作者说明为准。

钢木长椅原件采用展开陈列。成品按座板端部重新定位两副腿架、扶手、靠背支座、横撑和中央托架；在渲染图中复查各构件接合。

## 首批成品复验（11 件，候车亭为增强前版本）

| 成品 | 宽 × 高 × 深（米） | 三角面 | 内嵌图片 | GLB（MiB） |
| --- | --- | ---: | ---: | ---: |
| 玻璃公交候车亭 | 3.130 × 2.515 × 1.708 | 10,972 | 7 | 1.98 |
| 钢木步道长椅 | 1.972 × 0.867 × 0.670 | 12,500 | 9 | 20.31 |
| 玻璃罩街灯 | 0.704 × 3.871 × 0.386 | 30,610 | 4 | 8.32 |
| 旧漆铸铁消防栓 | 0.275 × 0.799 × 0.318 | 43,158 | 3 | 7.70 |
| 混凝土道路隔离墩 | 1.545 × 0.831 × 0.639 | 60,928 | 3 | 10.94 |
| 壁挂公共电话 | 0.401 × 0.740 × 0.301 | 48,132 | 3 | 8.43 |
| 带盖锈蚀金属垃圾桶 | 0.773 × 0.906 × 0.549 | 7,532 | 3 | 9.06 |
| 铸铁给水井盖 | 0.691 × 0.068 × 0.691 | 6,301 | 3 | 7.66 |
| 街边公用设备箱 | 0.520 × 1.120 × 0.432 | 4,404 | 3 | 6.78 |
| 风化木花箱 | 0.913 × 0.425 × 0.414 | 8,094 | 3 | 7.72 |
| 店前立式黑板 | 0.920 × 1.509 × 0.759 | 2,372 | 6 | 9.11 |

11 件模型在 Chrome 中从交付 GLB 独立加载并实渲，Khronos glTF Validator 均为零错误、零警告。模型和贴图无外部 URI。源 ZIP 逐件解包校验，成品 SHA-256 与 manifest 一致。全部预览基于本组灯光与渲染器；全屋智能 App 内相同机位与光照下的对照尚待总控美术验收。

## 街道近景补充 · 2026-12-02

本次补选街巷修车摊的旧钢轮辋与旧货摊陈列用的便携电影摄影机。Poly Haven 逐件提供作者、原始几何、PBR 贴图和 CC0 许可。轮辋属于官方 Hidden Alley 配景系列，GameMog 在其自用版本中将同一原件列为扫描资产，未找到作者的拍摄记录。摄影机的制作人 James Ray Cock 公开说明了摄影测量过程：团队以实物扫描校准轮廓和零件位置，依照扫描重建网格，再制作材质。两件都从原厂 2K 文件开始打包。 [轮辋原件](https://polyhaven.com/a/rusted_wheel_rim_01) · [扫描标注](https://gamemog.com/library) · [摄影机原件](https://polyhaven.com/a/vintage_video_camera) · [摄影机作者制作记录](https://blenderartists.org/t/vintage-camera-poly-haven/1594908) · [CC0 许可](https://polyhaven.com/license)

## 馆藏近景补件复验

候车亭保留三块玻璃和原始点位。每块玻璃厚 10 mm，新切边做 1.5 mm 倒角，下缘增加橡胶衬垫与金属护槽。在原有 12 处夹持点增加双面夹板、内六角螺钉与压缩垫片。沿原有五块柱脚板的孔位补制 20 套垫圈、螺母及外露丝扣。成品预览从同一 GLB 分别拍摄全貌、玻璃下缘、夹持点和柱脚。垃圾桶另以掠射光复渲，可辨开口内侧和桶身竖筋间的锈痕。

| 本轮新增或替换模型 | 宽 × 高 × 深（米） | 三角面 | GLB（MiB） | 近景可见细节 |
| --- | --- | ---: | ---: | --- |
| 修车摊锈蚀钢轮辋 | 0.405 × 0.405 × 0.150 | 16,440 | 7.50 | 轮唇失圆、排气孔的翻边、孔沿锈蚀与阀嘴。 |
| 旧货摊便携电影摄影机 | 0.071 × 0.145 × 0.133 | 18,682 | 7.99 | 三镜头转盘、金属压圈、取景窗与壳体铭牌。 |
| 玻璃公交候车亭 | 3.130 × 2.515 × 1.708 | 47,076 | 3.32 | 护槽与玻璃间的垫层、夹板螺孔、垫圈与柱脚固定。 |

本类共 13 件。上轮馆藏标为推荐近景的 9 件逐一比对，GLB SHA-256 一致。两件新物件与增强候车亭已由制作者在亮底实渲中逐件检查。正式推荐等级由馆藏复核更新。全类 13 件的 Khronos 验证均为零错误、零警告。
