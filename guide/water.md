# 水体实景取样研究

2026-12-02，制作前核对瑞士联邦地形局的地形、正射影像与官方水域图层。每件取同一地点的独立窗口。选择数据时优先能同时看到水面、水岸衔接和有辨识度的地貌的位置。

|资料|来源与许可|采用方式|
|---|---|---|
|swissALTI3D|瑞士联邦地形局 swisstopo，[产品说明](https://www.swisstopo.admin.ch/en/height-model-swissalti3d)，[OGD 使用条件](https://www.swisstopo.admin.ch/en/conditions-geodata)|使用 0.5 米高程栅格生成真实地形和岸坡。|
|SWISSIMAGE|swisstopo，[产品说明](https://www.swisstopo.admin.ch/en/orthoimage-swissimage-10)，同上 OGD 条件|原始产品在平原和主要山谷的地面分辨率为 10 厘米，高山区通常为 25 厘米。以原始地理坐标对应地表基色。|
|官方基础地图矢量瓦片 water 图层|[技术文档](https://docs.geo.admin.ch/visualize-data/vector-tiles.html)，[数据及署名说明](https://www.geo.admin.ch/en/vector-tiles-service-available-services-and-data)|解码 water 面要素，投影到地形同一坐标系，约束水面及干湿带。|

swisstopo 免费地理数据允许注明来源后再利用与发布，包括商业使用。署名保留在资产元数据与清单中。对于基础地图同时保留官方列出的署名。水波与近景微表面材质为基于当地水岸形态的视觉模拟。地形产品描述裸地；水下深度、逐时流量和风浪未作为测量成果。


地表高程另采用同机构发布的 0.5 米 swissSURFACE3D Raster，读取实际 STAC 产品瓦片，记录原始 SHA-256。航空激光首回波有助于估算树冠位置与高度，枝叶采用独立几何。[产品说明](https://www.swisstopo.admin.ch/en/height-model-swisssurface3d-raster)

马贾河、韦尔扎斯卡和莱茵瀑布的陡壁在初次试渲中出现正射纹理被纵向拉伸的问题。补充研究 Poly Haven 的 Rock Face 03。摄影为 Dario Barresi，材质处理为 Rico Cilliers。使用可再分发的 CC0 资产，为近垂直岩面提供独立的裂隙、微法线与粗糙度，不作为这些地点实测的岩性记录。[素材页面](https://polyhaven.com/a/rock_face_03) · [摄影与处理署名](https://api.polyhaven.com/info/rock_face_03) · [许可](https://polyhaven.com/license)

[岸边近景重建](../workflows/water/shoreline/source/研究记录.md)
