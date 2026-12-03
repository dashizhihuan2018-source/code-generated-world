# 输入、署名与许可范围

## 可公开的配方内容

项目自写的输入校验、Creator API 调用、相对骨骼姿态、服装贴合与 GLB 装配代码按 MIT 提供，见 LICENSE。Epic 工具、C++ 引擎代码、Core Data、人体烘焙、毛发卡片、授权人的本地工程与最终 GLB 都由本机提供或生成。发布配方与发布成品分别核定。

随包的 MakeHuman eyebrow001、female_elegantsuit01、male_worksuit01 和 shoes04 取自系统资产，各自 OBJ 首部保留 2020 年 CC0 声明以及 Data Collection AB、Joel Palmius、Jonas Hauquier 的署名。PNG 为同一系统资产的贴图。运行时按角色重贴服装、眉与鞋。 [系统资产包](https://static.makehumancommunity.org/assets/assetpacks/makehuman_system_assets.html) · [CC0](https://creativecommons.org/publicdomain/zero/1.0/)

## 用户自备 Epic 输入

使用自己的 Epic 账户安装 UE 5.8 和 Creator Core Data，再执行 README 的 Creator 命令。程序在本机调用 Creator 与 glTF Exporter。林蓉加载 Vivian，乔语加载 Aera。角色参数见各自 creator.py。export_groom.py 根据本地引擎对象路径导出指定发型与参考脸。两个角色的头身分别为 HZ_LinRong-2k.glb 和 HZ_QiaoYu-2k.glb，其余所需本地烘焙逐项列于 roles.json。装配程序不会读取项目账户凭据。

Epic 将 MetaHuman 纳入标准 UE 许可，可在其他引擎使用。UE EULA 第 4(a)(i) 节列举满足条件的自制角色文件作为 Non-Engine Products，第 5 节规定引擎代码及工具的分发方式。此包只提供参数、自写代码与有明确来源的开放衣物。Epic 内容仍按用户取得时的条款使用；这份配方的 MIT 声明不涵盖上游内容。[MetaHuman 许可](https://www.metahuman.com/license) · [Unreal Engine EULA](https://www.unrealengine.com/eula/unreal)

## 鞋和陆川的其他输入

- 林蓉、陆川的低帮鞋为 Shopify 的 Materials Variants Shoe，CC BY 4.0。林蓉 Creator 命令从以下固定版本下载并验 SHA。陆川将同一文件备为 parts/shoe.glb。成品镜像、调色、缩放及调整了位置，保留作者署名和变更说明。[固定版本](https://github.com/KhronosGroup/glTF-Sample-Assets/tree/e124e8d8d7330a5372bc2b4d00d39a4a9d7997ea/Models/MaterialsVariantsShoe) · [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/)
- 陆川的 HZ_LuChuan.glb、parts/base-face.glb、parts/hair.strands、parts/brows.strands、parts/native-nails.png 取自既有本地 Kelvin 定制工程导出，包括头身、参考脸、侧分发丝、眉及甲面掩模。陆川精确模式针对持有这些烘焙的使用者。单有官方预设不提供这组完全相同的导出文件。
- parts/denim.glb 为 punkduck 的 Denim Jacket（CC BY 3.0），parts/outfit.glb 为 Elvaerwyn 的 Elvs Mens sweater pant set1（作者写明 CC BY，文件未标版本）。两者是既有工程的预处理 GLB，精确复建使用相同哈希；作者下载页提供 OBJ 及贴图。装配重贴夹克与内搭、修改袖口及衣内遮挡。保留原作者和处理说明。[夹克原作](https://files.makehumancommunity.org/sites/default/files/clothes/1665/825879467/denim_jacket.obj) · [内搭原作](https://files.makehumancommunity.org/sites/default/files/clothes/2512/420954125/elvs_mens_sweatersuitset1.obj)
- 陆川的 motion/07.asf 和 motion/07_01.amc 由使用者从 CMU Graphics Lab 获取。用第 10 帧计算陆川静止步态。来源致谢 Carnegie Mellon University Graphics Lab，NSF EIA-0196217。原始动作不随配方发布。[CMU 条款](https://mocap.cs.cmu.edu/) · [骨架](https://mocap.cs.cmu.edu/subjects/07/07.asf) · [动作](https://mocap.cs.cmu.edu/subjects/07/07_01.amc)
