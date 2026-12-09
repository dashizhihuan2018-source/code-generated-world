# 杭州街景树木 LOD

四个原素材 ID 各有一份已发布的特写母本、一个街景 GLB 和一个远景 GLB。manifest.json 的 levels 按 LOD0、LOD1、LOD2 排列，file 相对清单地址解析。每档均记录实际交付文件 SHA-256、字节数和默认场景展开的三角面数。桂花叶片衍生影像按 CC BY 2.0 署名 Juni (jam343)，详见清单中的原图、作者和许可地址。其余三株按原模型 MIT 授权。配方与运行时代码采用 source/LICENSE 的 MIT 许可。

## 重建

已验证环境为 Python 3.12。安装 source/requirements.txt 中的四个固定依赖。按 manifest.json 对应行的 levels[0].file 下载母本，也可直接使用哈希相符的本地副本。配方启动时核对母本指纹。以桂花的街景层为例，从本目录运行下列命令。远景使用 --level 2。

```sh
python3 -m pip install -r source/requirements.txt
python3 source/build_lod.py /absolute/path/osmanthus.glb /absolute/output/lod1.glb --level 1
```

配方从各物种原始叶、花、果网格烘焙透明图集，按原模型的枝端变换安放叶片和花果。主干和侧枝保留三维几何，按木质单元的尺度取舍并简化，树皮从母本采样为顶点色。两份街景网格均合并成木质与冠层两个绘制批次。拍摄木纹、叶脉、单朵花或单个果实时使用 LOD0。街景档位会减少细枝，远景冠层也更稀疏。

## Three.js 使用

将以下模块放在与场景相同的 Three.js 环境中。为街道创建同一个 library，复用每个档位的几何和材质。每帧调用 update，只有档位变化时才替换显示对象。异步错误可通过应用的加载错误处理器接收。

```js
import { streetTreeLibrary } from './street-lod.mjs';
const url = new URL('./manifest.json', import.meta.url);
const entries = await (await fetch(url)).json();
const library = streetTreeLibrary(loader, entries, url);
const tree = library.create('trees-proc-hz-osmanthus');
scene.add(tree.root);
await tree.ready;
// 放在相机控制器更新之后
await tree.update(camera);
```

街道默认以 18 米作中远档切换距离，离开时附加 12% 缓冲。缩放过的树按世界尺度换算。需要特写的单株可传入 {closeups:true}，在距模型放置原点 3 米内请求母本。tree.level 返回已经显示的层级。退出场景时调用 library.dispose()。

## 验证与合版

各树 evidence/comparison.webp 的三个单株视图使用同一相机，第四格为 12 株远景。three.json 记录无阴影测试场景的实际 Three.js 绘制数。masterSinglePass 为统一单遍材质统计，counts 为原材质的实际提交数，透明或透射材质可能增加绘制通道。rowTriangles/rowCalls 是 12 株均参与绘制的远景统计；不代表具体设备帧率。rebuild.json 记录从同一母本独立重建后的 SHA-256。

在制作仓库内可运行 verify.py（Python 3.12）独立重建，用 node probe.mjs 运行 Chrome / Playwright 实渲验证，再用 python3 contact.py 更新对照图。宿主网站 staging 副本可执行 python3 integrate.py /absolute/path/to/staging-site。脚本核对母本哈希，然后安装静态资源、卡片精度选择和成排预览，并重建 SQLite。两项外地参考的字段见 locations.json。集成脚本保留四个母本的原下载链接、卡片和计数。公网发布由总控执行。
