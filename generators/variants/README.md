# 生成写实模型的变体

同一原型可用整数种子调整形体或表面。生成器从图鉴读取固定版本 GLB，保留原始材质与纹理，输出新的 GLB 和一份包含原作者、许可、参数及源模型指纹的 JSON。

![种子 42，由四件输出 GLB 实渲](examples.webp)

上排为海岛树与菲亚特，下排为步行者与帝王蝶。

|参数|变化|上游原型|
|---|---|---|
| `tree` | 按高度改变风向和树冠弯曲幅度，固定根部 | [海岛树](../../credits/trees-hq-island-tree-01.md) |
| `car` | 调配车身色漆、粗糙度及透明罩光层 | [菲亚特 Nuova 500 F](../../credits/vehicles-hq-fiat-nuova.md) |
| `person` | 固定双脚，小幅调整腰部以上的侧向重心 | [绿条纹衫步行者](../../credits/people-hq-stripe-walker.md) |
| `butterfly` | 保持胸腹轴，沿两侧翅根改变收翅角度 | [帝王蝶](../../credits/animals-hq-monarch-butterfly.md) |

克隆主分支后，在仓库目录运行下列命令。需要 Blender 5.2，首次运行会下载原型并缓存。

```sh
blender -b --python-exit-code 1 -P generators/variants/generate.py -- tree 42 ./assets/tree-42.glb
```

将 `tree` 换为表中其他参数即可生成相应模型。每次分发衍生物时附上同名 JSON。生成器采用 MIT，衍生模型沿用每件原型的许可。
