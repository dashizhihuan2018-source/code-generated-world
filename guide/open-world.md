# 从 GTA V 社区工具到街区生成

Sollumz 在 Blender 中为物件保留不同细节等级的网格引用。YMAP 测试样本则用原型名、坐标和旋转描述场景实体。图鉴采用相同的职责划分：完整模型独立保存，街角示例只记录素材 ID 与摆放参数。相机距离、渲染预算和具体游戏引擎决定项目端如何进一步减面。[LOD 网格管理](https://github.com/Sollumz/Sollumz/blob/2a42da6531d47ea828d895873987df074c055482/lods.py) · [YMAP 场景实体](https://github.com/Sollumz/Sollumz/blob/2a42da6531d47ea828d895873987df074c055482/tests/assets/cwxml/ymap/test_hd_lod_pair.ymap.xml)

EZ Tree 为树木生长初始化确定性的随机数，再沿枝条的局部截面构造几何。图鉴里的原创码头灯用种子生成铜绿和铸造纹理，街角脚本用种子选择车型、放置点与朝向。树阵或动物群可用 `populate` 指定最小间距和禁入区。[EZ Tree 树生成器](https://github.com/dgreenheck/ez-tree/blob/dcf309bd86bd521083d9c70f01f2de45fdc7c457/src/lib/tree.js)

GTA VI 的公开成像参照与各类别的近景检查见[选材依据](quality.md)。
