# 杭州街道配景

十件设施覆盖西湖堤岸、龙井茶户、杭州春茶市集、余杭制伞作坊、河坊街和拱宸桥河埠。素材清单中的 scene 供场景放置，season 供陈列组合。编织结构、器具、刻度、字形笔画、叶片、花瓣与表面纹理均可从源码生成；研究网页仅用于确认当地用途和材料。

## 单件重建

安装 Python 3.9 以上版本和 Blender 5.2 LTS。入口脚本只用 Python 标准库。模型生成器在 Blender 自带的 Python 内运行，使用随 Blender 发行的 bpy、mathutils、NumPy 和 glTF 导出器。双视角实渲另使用 Blender 内置 Cycles 与 glTF 导入器。把 Blender 加入 PATH，或设置 BLENDER_BIN 为可执行文件绝对路径。macOS 还会查找 /Applications/Blender.app/Contents/MacOS/Blender。

在解压后的 source 目录中运行：

```sh
python3 build_one.py props-proc-hz-tea-tray "$(pwd)/../models/props-proc-hz-tea-tray.glb"
```

第一个参数为清单中的完整 ID，第二个参数为绝对 GLB 路径。入口会创建父目录。种子已固定；编织图形和曲线为确定性构造，木纹、茶叶散布和釉色变化使用稳定的材质或对象种子。首次安装软件后可以离线工作，源码目录中包含全部必需输入。

## 批量与验收

```sh
python3 batch.py --jobs 2
python3 batch.py tea-tray tea-wok --jobs 2
python3 check_delivery.py
```

批量脚本从各件最终 GLB 新建渲染场景，保存 880 × 880 的全貌和特写，并更新上一级 manifest.json。check_delivery.py 用标准库检查十项来源、SHA-256、两幅 WebP、GLB 三角网格、材质和内嵌纹理。模型以米为单位，GLB 为 Y 向上。铜轴折扇、青釉荷缸及茶具按展示姿态建模；水位标尺的高程由应用现场设定。

## 地方资料与设计范围

| 选题 | 资料直接支持的内容 | 本件设计 |
| --- | --- | --- |
| 摊青竹匾、炒茶锅 | 龙井村走访记载鲜叶摊在竹匾上，旁有炒茶铁锅。[现场记录](https://mzj.sh.gov.cn/lnb-lyxx/20240521/89c37397112645138464d600a2f3e113.html) | 逐条穿插的篾底与圆口包边；圆锅、电热柜与旋钮 |
| 纸伞穿线架 | 田野调查记录杭州余杭纸伞骨架制作、穿花线和湿糊工序。[中国非遗网](https://www.ihchina.cn/Article/Index/detail?id=26604) | 工装台、夹具、伞骨长度与穿线花样 |
| 市集试茶摊 | 杭州市供销社记录春茶市集的陈列、炒制及试饮。[主办方活动记录](https://gxs.huaibei.gov.cn/snzd/57910535.html) | 挂旗、布篷和试饮器具的陈列 |
| 货栈杆秤、石埠系船环 | 拱墅区大运河文化研究院记载桥西保留仓库、商店、船埠与码头。[桥西历史街区](https://www.gongshu.gov.cn/art/2024/4/30/art_1229789753_59080391.html) | 适于货物称量的架设方式、铁环与石座构造 |
| 水位标尺 | 新华社记者走访拱宸桥水文站，记录水位等监测项目。[现场报道](https://www1.xinhuanet.com/local/20240112/8e5fb1f2d6014bbd96316e07c91e0284/c.html) | 模块化 E 形水尺与安装木桩 |
| 园林坐凳 | 西湖景区公共家具规划提出木、石材与流线形座椅。[规划文本印刷页 162](https://westlake.hangzhou.gov.cn/attach/-1/2010091025032014399.pdf#page=163) | 弧形坐面、锥形石支座与藏在下方的金属托件 |
| 黑纸折扇 | 国家级非遗项目资料记录杭州黑纸扇、柿漆纸面、竹骨和扇子巷。[项目档案](https://www.ihchina.cn/project_details/14415.html) | 山水线饰、折面、挂穗与独立展示托 |
| 缸栽荷花 | 杭州日报记录钱王祠莲荷展使用多种盆栽荷花。[现场报道](https://mdaily.hangzhou.com.cn/hzrb/2026/06/24/article_detail_1_20260624A017.html) | 青釉缸轮廓、叶脉、花瓣与水面 |

catalogue.py 保存上表对应的逐件取景点与来源。teahouse.py、waterfront.py 构造实体；form.py、geometry.py 提供编织、扫掠、旋转和五金构件；surface.py 合成底色、切线空间法线和粗糙度金属度纹理。全部源码与本组生成资产采用 MIT 许可，见 LICENSE。

## 本批复验

在 macOS 的 Blender 5.2.0 LTS 上，仅复制 source 到独立空目录，按单件入口生成十个 GLB。十件的 SHA-256 均与交付件一致。Khronos glTF Validator 对十件均报告零错误、零警告。
