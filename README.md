# 代码生成世界

**南空原创模型不开源，仅供在线预览。** 使用请在图鉴详情按编号[联系南空申请授权](https://github.com/dashizhihuan2018-source/code-generated-world/issues/new?title=%E6%A8%A1%E5%9E%8B%E6%8E%88%E6%9D%83%E7%94%B3%E8%AF%B7%20%C2%B7%20%E8%AF%B7%E5%A1%AB%E5%86%99%E7%BC%96%E5%8F%B7&body=%E6%A8%A1%E5%9E%8B%E7%BC%96%E5%8F%B7%EF%BC%9A%E8%AF%B7%E5%A1%AB%E5%86%99%E7%BC%96%E5%8F%B7%0A%E7%94%A8%E9%80%94%EF%BC%9A%0A%E4%BD%BF%E7%94%A8%E8%8C%83%E5%9B%B4%E4%B8%8E%E6%9C%9F%E9%99%90%EF%BC%9A%0A%0A%E8%AF%B7%E5%8B%BF%E5%9C%A8%E5%85%AC%E5%BC%80%E8%AE%AE%E9%A2%98%E5%A1%AB%E5%86%99%E9%9A%90%E7%A7%81%E4%BF%A1%E6%81%AF%E6%88%96%E4%B8%8A%E4%BC%A0%E4%BF%9D%E5%AF%86%E6%96%87%E4%BB%B6%E3%80%82)。[原创模型使用说明](MODEL-LICENSE.md) · 第三方作品按各自许可使用。

[杭州场景模型选用索引](guide/hangzhou.md) · [打开图文素材库](https://dashizhihuan2018-source.github.io/code-generated-world/) · [生成街角](https://dashizhihuan2018-source.github.io/code-generated-world/examples/street.html) · [下载 Python 调用工具](https://dashizhihuan2018-source.github.io/code-generated-world/world.py)

总库按固定编号收录 **1228 件三维素材**，包括 455 件原创程序模型、465 件作者原作、308 件数据重建或授权改编模型。首页可按类别浏览全部模型，可按编号查看模型和授权说明。

[场景库](downloads/scene-collections.json) 按编号引用总库。同一件模型可以用于多个场景，统计时只计一次。新增场景从总库选取编号，新增模型通过 `tools/assign_asset_numbers.py` 登记。SQLite 可用 `SELECT a.number,a.name FROM model_scene m JOIN asset a USING(number) WHERE m.scene='housing' ORDER BY m.position` 读取住宅场景。

[原拆原建住宅 · 294 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=housing#library) 涵盖九类模型。原创住宅模型和生成器须联系南空授权。其他模型逐件查看署名与许可。知末选材链接、材质和场景合成单独列出。

[临建设计 · 38 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=linjian#library) 包含 21 件房屋、设施和场地部件，7 种植被、6 个人物和 4 款车。[按编号查找](downloads/linjian.json) · [停车与车辆](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=linjian&category=vehicles#library)。另列 4 款知末车辆实渲与小米 SU7 外部演示。

[退思园 42 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=tuisi#library) · [东大数字孪生 128 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu#library)

[新文科大楼 C17](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&asset=JZ0191&preview=1) 按构建 261 更新南立面和左墙。新增 [李文正图书馆 JZ0192](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=JZ0192&preview=1) 整楼和南入口，四牌楼梧桐沿用 SM0059，初次打开和「恢复原貌」均采用中央大道 003 号树的夏季形态。[东大模型与配景](https://dashizhihuan2018-source.github.io/seu-digital-twin/scene-kit/) · [第二批 24 件](https://dashizhihuan2018-source.github.io/code-generated-world/?source=sketchfab-02#library) · 按编号调用清单 [东大](downloads/sketchfab-seu.json) / [住宅](downloads/sketchfab-housing.json)。

[东大可编辑代码树](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&category=trees#library) · [直接编辑法国梧桐](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&category=trees&asset=SM0059&preview=edit#library)

法国梧桐、六朝松、湖岸垂柳、落叶玉兰、梅园梅花沿用 SM0059–SM0063。点「编辑植被」或在三维预览中右键，调整树形、枝叶、表皮，或增加多级新枝。玉兰和梅花按花朵调整。风动可以单独开关。「保存本株」按编号保存到当前浏览器，垂柳两档共用修改。「恢复原貌」后再保存即可清除修改。预览不改变公共模型，不同步到东大 App。原创模型和专用建模源码仍需授权。

[校园行人](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&category=people#library) 新增 10 件 Microsoft Rocketbox 成人角色。可在 3D 预览中切换行走与站立。每件 GLB 含 Walk、Idle 动画，Y 向上，+Z 朝前，沿路径播放时按 `gltf.scene.userData.stride` 米推进一个行走周期。模型和动作沿用微软 MIT 许可。

[RW0021 建筑系学生](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=RW0021&preview=1) 保留原号，增加跑步、冲刺和骑行。可独立调用 [CL0112 通勤自行车](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=CL0112&preview=1)。人物详情提供红色外套原版。

[Sketchfab 校园与住宅精选](https://dashizhihuan2018-source.github.io/code-generated-world/?source=sketchfab-selection#library) 共 36 件，其中东大可用 20 件、住宅可用 27 件，共用 11 件。逐件下载并保留署名，既有项目包不含此批新增模型。

建筑、构件和树形含推拟，供选型与组景，近景适用性按单件标注。项目模型按各自署名页保留权利。另附 [Poly Haven](https://polyhaven.com/license) 的 CC0 通用材质，每个项目 4 套，来源和尺寸见包内索引。

![从模型实渲的素材选页](media/hangzhou-selection.webp)

| 类别 | 全部来源 | 推荐近景 | 近景结构（扣除已签认同型） | 可从源文件重建 | 杭州场景 | 杭州可重建近景结构 |
|---|---:|---:|---:|---:|---:|---:|
| 树木 | 79 | 57 | 57 | 41 | 26 | 26 |
| 车辆 | 113 | 110 | 109 | 38 | 89 | 30 |
| 人物 | 127 | 11 | 11 | 0 | 0 | 0 |
| 街道配景 | 260 | 121 | 120 | 61 | 111 | 34 |
| 天气 | 79 | 66 | 66 | 52 | 46 | 41 |
| 水体 | 103 | 90 | 87 | 83 | 75 | 72 |
| 动物 | 113 | 97 | 97 | 41 | 91 | 26 |
| 建筑 | 201 | 84 | 84 | 66 | 32 | 32 |
| 道路与地形 | 153 | 128 | 128 | 129 | 103 | 103 |

[浏览杭州可重建近景](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=hangzhou-rebuildable#library)可按类型和地点选择独立结构。下载 SQLite 后，可用 `SELECT number, name, scene FROM hangzhou_rebuildable ORDER BY number;` 读取同一批素材。

[微软人物库 · 115 人](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=rocketbox#library) 以 RW0013 至 RW0127 收录全部不同人物，含前述 10 名校园行人。可按原名或编号检索，或从 [按编号读取的 JSON](downloads/rocketbox.json) 取得 GLB、步幅、周期、许可与 SHA-256。使用 `python3 world.py RW0023` 单独下载。儿童使用缩放后的成人动作，建议用于中远景。

## 编号与使用

同款模型更新或精修沿用原编号，不因版本变化重新编号。素材跨场景复用同一编号，退库编号保留。

[SQLite 图鉴](downloads/catalog.sqlite) 收录模型和逐项许可。公开预览所需的资源路径仅用于展示。授权申请请点击详情中的按钮，注明模型编号、项目用途与范围。

第三方示例可用 `python3 world.py PJ0230` 读取单目生物显微镜，并按 CC BY 4.0 保留署名。请逐件核对[署名与处理记录](credits/)。通用网页浏览器与客户端工具的代码许可见 [LICENSE](LICENSE)。
