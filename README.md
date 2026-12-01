# 代码生成世界

[打开图文素材库](https://dashizhihuan2018-source.github.io/code-generated-world/) · [生成街角](https://dashizhihuan2018-source.github.io/code-generated-world/examples/street.html) · [下载 Python 调用工具](https://dashizhihuan2018-source.github.io/code-generated-world/world.py)

共 **154 件三维素材**。包括 101 件作者原作整理、50 件基于扫描或测绘资料等制作的衍生模型，以及 3 件原创程序模型。站内支持分类、关键词和近景筛选，每张卡均有真实渲染、三维预览、作者授权和下载入口。模型文件以固定 Git 提交寻址，SHA-256 随目录交付。

![从模型实渲的素材选页](media/selection.webp)

|类别|全部模型|近景推荐|
|---|---:|---:|
|树木|14|10|
|车辆|16|12|
|人物|12|10|
|街道配景|14|13|
|天气|17|12|
|水体|20|10|
|动物|17|13|
|建筑|17|10|
|道路与地形|27|13|

## 在新项目中调用

### Three.js

在使用 Three.js 的项目目录运行一次。工具包按 ID 加载选定的模型。

```sh
npm install https://dashizhihuan2018-source.github.io/code-generated-world/downloads/code-generated-world-2.0.0.tgz three@0.180.0
```

```js
import { loadAsset, populate } from 'code-generated-world';

const { scene: car } = await loadAsset('vehicles-hq-mustang-mach1');
scene.add(car);

// 在 32 × 24 米的地块生成树群，留出中间通道。
const grove = await populate({
  ids: ['trees-hq-silver-birch', 'trees-hq-jacaranda-tree'],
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
python3 world.py vehicles-hq-mustang-mach1 --out ./assets
```

在可导入 `world.py` 的 Blender Python 环境中，可用 `from world import add_to_blender` 后调用 `add_to_blender('weather-hq-cumulus-01')`。未安装 Python 的项目也可直接使用图鉴的下载按钮。

### 重做素材

- **树木、车辆、人物与动物**　通过种子改变树冠风弯、车漆、站姿重心或蝶翼开合，将带原纹理的衍生模型导出 GLB。[四类模型生成器与实际输出](generators/variants/)
- **铜制码头灯**　Blender 生成十三道棱镜、铸造护架、垫圈、锚栓，以及 1K 铜绿、粗糙度和法线贴图。运行 `blender -b --factory-startup -P generators/harbor-light/generate.py -- 42 harbor-light.glb` 即可换种子导出。[生成器](generators/harbor-light/generate.py)
- **雨雪与云体**　代码按雨滴和雪晶形态构造近摄网格，可从雷达体扫重建天气体积。VDB 用 Blender 或 Houdini 打开。网页提供按原密度场下采样的交互预览。[天气脚本](workflows/weather/source/)
- **水域、道路与地形**　坐标、边界、高程、地表采样和贴图共同决定形体。导出前仍可调整水位、波形或表面构造。[水域脚本](workflows/water/) · [道路脚本](workflows/roads/)

## 选材与许可

近景推荐以交付模型的实际渲染为依据；中远景样品注明适用视距。人物与馆藏动物多为静态扫描。部分建筑只采集立面，其可用面写在卡片里。GTA VI 为视觉参照，逐件交付状态和镜头建议以图鉴为准。[选材依据](guide/quality.md) · [GTA V 社区工具源码笔记](guide/open-world.md)

原创程序采用 MIT。第三方模型各自适用 CC0、CC BY 或数据提供方的条款。复用时保留所属作品的作者、原始出处、许可与改动说明。每件素材有一份独立署名文件，程序化接口的模型列表见机器可读目录。[逐件署名](credits/) · [完整目录](catalog.json)

网站与源码在 `main`。完整 GLB 和 OpenVDB 按类别保存在 `models-*` 分支。图鉴与工具使用固定版本地址，日常接入无需克隆所有模型分支。
