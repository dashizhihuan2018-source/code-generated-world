# 代码生成世界

[杭州场景模型选用索引](guide/hangzhou.md) · [打开图文素材库](https://dashizhihuan2018-source.github.io/code-generated-world/) · [生成街角](https://dashizhihuan2018-source.github.io/code-generated-world/examples/street.html) · [下载 Python 调用工具](https://dashizhihuan2018-source.github.io/code-generated-world/world.py)

总库按固定编号收录 **1205 件三维素材**，包括 433 件原创程序模型、465 件作者原作、307 件数据重建或授权改编模型。首页可按类别浏览全部模型，近景推荐与源码重建可单独筛选。

[场景库](downloads/scene-collections.json) 按编号引用总库。同一件模型可以用于多个场景，统计时只计一次。新增场景从总库选取编号，新增模型通过 `tools/assign_asset_numbers.py` 登记。SQLite 可用 `SELECT a.number,a.name FROM model_scene m JOIN asset a USING(number) WHERE m.scene='housing' ORDER BY m.position` 读取住宅场景。

[原拆原建住宅 · 294 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=housing#library) 涵盖九类模型，含 [50 件原创模型多格式包](downloads/housing/housing-50.zip) 与 [生成器](downloads/housing/generators.zip)。尺寸用于方案示意，需按项目复核。运行 `python3 world.py --rebuild JZ0175` 可复现回迁板楼。其他模型逐件查看署名与许可。知末选材链接、材质和场景合成单独列出。

[退思园 42 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=tuisi#library) · [东大数字孪生 127 件](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu#library)

[新文科大楼 C17](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&asset=JZ0191&preview=1) 同步构建 255 的外观模型。[东大模型与配景](https://dashizhihuan2018-source.github.io/seu-digital-twin/scene-kit/) · [第二批 24 件](https://dashizhihuan2018-source.github.io/code-generated-world/?source=sketchfab-02#library) · 按编号调用清单 [东大](downloads/sketchfab-seu.json) / [住宅](downloads/sketchfab-housing.json)。

[校园行人](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=seu&category=people#library) 新增 10 件 Microsoft Rocketbox 成人角色。可在 3D 预览中切换行走与站立。每件 GLB 含 Walk、Idle 动画，Y 向上，+Z 朝前，沿路径播放时按 `gltf.scene.userData.stride` 米推进一个行走周期。模型和动作沿用微软 MIT 许可。

[RW0021 建筑系学生](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=RW0021&preview=1) 保留原号，增加跑步、冲刺和骑行。可独立调用 [CL0112 通勤自行车](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=CL0112&preview=1)。人物详情提供红色外套原版。

[Sketchfab 校园与住宅精选](https://dashizhihuan2018-source.github.io/code-generated-world/?source=sketchfab-selection#library) 共 36 件，其中东大可用 20 件、住宅可用 27 件，共用 11 件。逐件下载并保留署名，既有项目包不含此批新增模型。

建筑、构件和树形含推拟，供选型与组景，近景适用性按单件标注。项目模型按各自署名页保留权利。另附 [Poly Haven](https://polyhaven.com/license) 的 CC0 通用材质，每个项目 4 套，来源和尺寸见包内索引。

![从模型实渲的素材选页](media/hangzhou-selection.webp)

| 类别 | 全部来源 | 推荐近景 | 近景结构（扣除已签认同型） | 可从源文件重建 | 杭州场景 | 杭州可重建近景结构 |
|---|---:|---:|---:|---:|---:|---:|
| 树木 | 79 | 57 | 57 | 41 | 26 | 26 |
| 车辆 | 112 | 110 | 109 | 38 | 89 | 30 |
| 人物 | 127 | 11 | 11 | 0 | 0 | 0 |
| 街道配景 | 252 | 121 | 120 | 61 | 111 | 34 |
| 天气 | 79 | 66 | 66 | 52 | 46 | 41 |
| 水体 | 103 | 90 | 87 | 83 | 75 | 72 |
| 动物 | 113 | 97 | 97 | 41 | 91 | 26 |
| 建筑 | 191 | 84 | 84 | 66 | 32 | 32 |
| 道路与地形 | 149 | 128 | 128 | 129 | 103 | 103 |

[浏览杭州可重建近景](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=hangzhou-rebuildable#library)可按类型和地点选择独立结构。下载 SQLite 后，可用 `SELECT number, name, scene FROM hangzhou_rebuildable ORDER BY number;` 读取同一批素材。

[微软人物库 · 115 人](https://dashizhihuan2018-source.github.io/code-generated-world/?collection=rocketbox#library) 以 RW0013 至 RW0127 收录全部不同人物，含前述 10 名校园行人。可按原名或编号检索，或从 [按编号读取的 JSON](downloads/rocketbox.json) 取得 GLB、步幅、周期、许可与 SHA-256。使用 `python3 world.py RW0023` 单独下载。儿童使用缩放后的成人动作，建议用于中远景。

## 按编号调用

每件素材都有固定编号。前两位表示类型，后四位在该类型内顺序分配，从 `0001` 起。模型精修沿用原号，撤下的编号保留。网站搜索框可直接输入完整编号，详情页可复制编号或调用代码。

| 树木 | 车辆 | 人物 | 配景 | 天气 | 水体 | 动物 | 建筑 | 道路与地形 |
|---|---|---|---|---|---|---|---|---|
| SM | CL | RW | PJ | TQ | ST | DW | JZ | DL |

```js
import { loadAsset } from 'code-generated-world';
const { scene: building } = await loadAsset('JZ0001');
scene.add(building);
```

```sh
python3 world.py JZ0001
python3 world.py --rebuild SM0001
```

[按编号打开建筑 JZ0001](https://dashizhihuan2018-source.github.io/code-generated-world/?asset=JZ0001) · [查看永久编号表](downloads/asset-numbers.json)

## 查询素材数据库

[下载 SQLite 数据库](https://dashizhihuan2018-source.github.io/code-generated-world/downloads/catalog.sqlite)。按分类查询数量、镜头评级和可从源码重建的数量，可在本地使用 SQLite 浏览器，或运行以下命令。

```sh
sqlite3 -header -column catalog.sqlite 'SELECT * FROM inventory ORDER BY category;'
sqlite3 -header -column catalog.sqlite "SELECT name, triangles_all_meshes, embedded_images, max_known_texture_edge FROM asset JOIN model_spec ON asset.id=asset_id WHERE category='trees';"
sqlite3 -header -column catalog.sqlite "SELECT name, scene, file FROM asset WHERE category='trees' AND city='杭州';"
sqlite3 -header -column catalog.sqlite "SELECT number, lod, bytes, drawn_triangles, file FROM model_by_number WHERE number='SM0003';"
```

三角面统计覆盖文件内全部网格及 LOD。VDB 体积模型的网格规格留空。每条记录保存完整 JSON、不可变模型地址和 SHA-256。图片路径相对于图鉴网站根目录。下载同版 [模型规格 JSON](https://dashizhihuan2018-source.github.io/code-generated-world/downloads/model-facts.json) 至 `downloads/model-facts.json`，与 `catalog.json` 一起运行 `python3 tools/build_database.py` 即可重建数据库。

## 在新项目中调用

### 从源码重新生成

选中附有生成器的模型后，点击「复制重建命令」。本机 Python 工具会核对源码包的 SHA-256，并运行该模型自己的构造程序；输出目录同时保存模型、作者、许可与生成结果指纹。各类需要的运行环境见[生成器索引](generators/hangzhou/README.md)。也可以直接下载原尺寸 GLB 或 OpenVDB。

```sh
curl -fLO https://dashizhihuan2018-source.github.io/code-generated-world/world.py
python3 world.py --rebuild props-proc-hz-tea-tray --out ./assets
```

### Three.js

在使用 Three.js 的项目目录运行一次。工具包按 ID 加载选定的模型。

```sh
npm install https://dashizhihuan2018-source.github.io/code-generated-world/downloads/code-generated-world-4.0.65.tgz three@0.180.0
```

```js
import { loadAsset, populate } from 'code-generated-world';

const { scene: teaTray } = await loadAsset('props-proc-hz-tea-tray');
// 编号卡标注街景档的树可选 street，其他可用档位见卡片。省略 lod 时加载特写母本。
const { scene: tree } = await loadAsset('trees-proc-hz-osmanthus', { lod: 'street' });
scene.add(tree);
scene.add(teaTray);

// 在 32 × 24 米的地块生成树群，留出中间通道。
const grove = await populate({
  ids: ['SM0003', 'SM0004'], lod: 'street',
  count: 9, width: 32, depth: 24, spacing: 5, seed: 42,
  excluded: [[-2, -12, 2, 12]]
});
scene.add(grove);
```

`populate` 为每个用到的原型加载一次网格和材质，并生成可编辑的摆放节点。`groundAt(x,z)` 可传入项目的地面高度采样函数。摆不下时，`group.userData.placed` 返回实际放置数。街角示例可更换种子并下载位置和朝向表。[场景源码](examples/street.js)

### Blender、Houdini 与离线项目

打开图鉴，选择模型，点击「下载 GLB」或「下载 VDB」。GLB 包含几何、材质与该模型使用的贴图，VDB 保存三维密度场。「复制下载命令」会同时保存模型和署名说明。Python 工具还会校验 SHA-256，重复调用可复用本地文件。

```sh
curl -fLO https://dashizhihuan2018-source.github.io/code-generated-world/world.py
python3 world.py props-proc-hz-tea-tray --out ./assets
```

在可导入 `world.py` 的 Blender Python 环境中，可用 `from world import add_to_blender` 后调用 `add_to_blender('weather-hq-cumulus-01')`。未安装 Python 的项目也可直接使用图鉴的下载按钮。

### 重做素材

- **树木、车辆、人物与动物**　通过种子改变树冠风弯、车漆、站姿重心或蝶翼开合，将带原纹理的衍生模型导出 GLB。[四类模型生成器与实际输出](generators/variants/)
- **铜制码头灯**　可重建棱镜、铸造护架、灯盖铰链、防水进线压盖和胶封。运行 `python3 world.py --rebuild props-hq-harbor-light` 可导出本版模型。[本版源码包](https://raw.githubusercontent.com/dashizhihuan2018-source/code-generated-world-props/b992bd84f3a4da266d552beb7eac2bdf45b9150e/assets/fadcb28b942209d7a975/source-props-fadcb28b942209d7a975.zip)
- **雨雪与云体**　代码按雨滴和雪晶形态构造近摄网格，可从雷达体扫重建天气体积。VDB 用 Blender 或 Houdini 打开。网页提供按原密度场下采样的交互预览。[天气脚本](workflows/weather/source/)
- **水域、道路与地形**　坐标、边界、高程、地表采样和贴图共同决定形体。导出前仍可调整水位、波形或表面构造。[水域脚本](workflows/water/) · [道路脚本](workflows/roads/)

## 选材与许可

近景推荐以交付模型的实际渲染为依据；中远景样品注明适用视距。人物与馆藏动物多为静态扫描。部分建筑只采集立面，其可用面写在卡片里。GTA VI 为视觉参照，逐件交付状态和镜头建议以图鉴为准。[选材依据](guide/quality.md) · [GTA V 社区工具源码笔记](guide/open-world.md)

原创程序采用 MIT。第三方模型各自适用 CC0、CC BY 或数据提供方的条款。复用时保留所属作品的作者、原始出处、许可与改动说明。每件素材有一份独立署名文件，程序化接口的模型列表见机器可读目录。[逐件署名](credits/) · [完整目录](catalog.json)

网页、统一编号和 SQLite 数据库由本仓的 `main` 发布。模型、街景档和配方从对应分类仓库的固定提交加载。缩略图和建模指南由站点提供。

| 类型 | 仓库 |
| --- | --- |
| 动物 | [animals](https://github.com/dashizhihuan2018-source/code-generated-world-animals) |
| 建筑 | [buildings](https://github.com/dashizhihuan2018-source/code-generated-world-buildings) |
| 人物 | [people](https://github.com/dashizhihuan2018-source/code-generated-world-people) |
| 街道配景 | [props](https://github.com/dashizhihuan2018-source/code-generated-world-props) |
| 道路与地形 | [roads](https://github.com/dashizhihuan2018-source/code-generated-world-roads) |
| 树木 | [trees](https://github.com/dashizhihuan2018-source/code-generated-world-trees) |
| 车辆 | [vehicles](https://github.com/dashizhihuan2018-source/code-generated-world-vehicles) |
| 水体 | [water](https://github.com/dashizhihuan2018-source/code-generated-world-water) |
| 天气 | [weather](https://github.com/dashizhihuan2018-source/code-generated-world-weather) |

### 发布新增或修订素材

1. 在站点工作区更新 `catalog.json`，填写所属 `category`。新文件用 `incoming/<文件名>`，按分类放至工作区之外的 `<入库目录>/<分类>/<文件名>`。
2. 使用 `python3 tools/assign_asset_numbers.py` 沿用或分配编号，生成与当前目录对应的 `downloads/model-facts.json`。
3. 使用已登录的 GitHub CLI 运行 `python3 tools/publish_category_catalog.py --assets <入库目录>`。工具核对模型大小和 SHA-256，自动上传到对应仓库，生成固定提交地址，并同步重建站点目录及 SQLite。分类仓库达到 5 GB 入库阈值时停止更新索引。
4. 验证新版目录和编号后，将站点变更合入 `main`，由 GitHub Pages 更新原网址。重试时复用已验证且已上传的字节。
