# 从 GTA V 社区工具到街区生成

Sollumz 在 Blender 中为物件保留不同细节等级的网格引用。YMAP 测试样本则用原型名、坐标和旋转描述场景实体。图鉴采用相同的职责划分：完整模型独立保存，街角示例只记录素材 ID 与摆放参数。相机距离、渲染预算和具体游戏引擎决定项目端如何进一步减面。[LOD 网格管理](https://github.com/Sollumz/Sollumz/blob/2a42da6531d47ea828d895873987df074c055482/lods.py) · [YMAP 场景实体](https://github.com/Sollumz/Sollumz/blob/2a42da6531d47ea828d895873987df074c055482/tests/assets/cwxml/ymap/test_hd_lod_pair.ymap.xml)

EZ Tree 为树木生长初始化确定性的随机数，再沿枝条的局部截面构造几何。图鉴里的原创码头灯用种子生成铜绿和铸造纹理，街角脚本用种子选择车型、放置点与朝向。树阵或动物群可用 `populate` 指定最小间距和禁入区。[EZ Tree 树生成器](https://github.com/dgreenheck/ez-tree/blob/dcf309bd86bd521083d9c70f01f2de45fdc7c457/src/lib/tree.js)

GTA VI 的公开成像参照与各类别的近景检查见[选材依据](quality.md)。

## 在杭州街景中按编号种树

![八株碧桃和山樱按种子落位，中央留出通道](../media/hangzhou-spring-grove.webp)

图中八株树使用街景模型，由同一随机种子布置。中央通道避开树心。

桃花或樱花的街景模型保留母本的落点和花位。按编号选模型，用同一个种子和地块参数重新生成树阵，能保留树种、坐标和朝向。道路两侧共用原型网格。拍花簇近景时，可以单独用同一编号载入特写母本。

```js
import { populate } from 'code-generated-world';

const grove = await populate({
  ids: ['SM0003', 'SM0004'],
  lod: 'street',
  count: 8, width: 40, depth: 24, spacing: 6, seed: 42,
  excluded: [[-3, -12, 3, 12]]
});
scene.add(grove);
```

示例中的 6 米是项目设定的最小树心间距，中央 6 米宽通道按树心排除。项目可用 `groundAt(x, z)` 提供地面标高。所选编号需提供请求的档位，实际种下的株数可读 `grove.userData.placed`。

Sollumz 的 `LODLevels` 把不同精度的网格关联到同一物件；Infinigen 的卵石散布器先建立原型集合，再按选区、密度和尺寸分布摆放实例。这里借鉴两种做法，分别用编号选择网格、用种子记录摆放。树阵调用不会增加素材库的独立模型数量。[Sollumz 网格分档源码](https://github.com/Sollumz/Sollumz/blob/2a42da6531d47ea828d895873987df074c055482/lods.py#L122-L163) · [Infinigen 散布源码](https://github.com/Princeton-VL/infinigen/blob/53033dd55c7191cbc436be6ffbb63c026935a509/src/infinigen/assets/scatters/pebbles.py#L19-L38)
