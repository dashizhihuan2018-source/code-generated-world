const modelURL = new URL('media/shanghai-817f7cde.glb', document.baseURI).href;
const message = document.querySelector('#message');
const example = document.querySelector('#example');
example.textContent = `import { AnimationMixer } from 'three';
import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
import { MeshoptDecoder } from 'three/addons/libs/meshopt_decoder.module.js';

// Shang Hai Style Lady in glasses — aribb · CC BY 4.0
// https://sketchfab.com/3d-models/shang-hai-style-lady-in-glasses-2e4260a3cdd5402f954ed2d932536e7d
// https://creativecommons.org/licenses/by/4.0/
export async function addSeatedLady(scene) {
  const loader = new GLTFLoader().setMeshoptDecoder(MeshoptDecoder);
  const {scene: lady, animations} = await loader.loadAsync(
    '${modelURL}'
  );
  const mixer = new AnimationMixer(lady);
  mixer.clipAction(animations[0]).play();
  mixer.update(0);
  scene.add(lady);
  return lady;
}`;
document.querySelector('[data-copy]').onclick = async () => {
  try {
    await navigator.clipboard.writeText(example.textContent);
    message.textContent = '已复制 Three.js 调用与作者署名。';
  } catch {
    document.querySelector('details').open = true;
    message.textContent = '请在下方代码框选择并复制。';
  }
};
const ladyButton = document.querySelector('[data-view=lady]');
let display, frame;
ladyButton.onclick = async () => {
  const panel = document.querySelector('#lady-view');
  if (!panel.hidden) {
    panel.hidden = true;
    cancelAnimationFrame(frame);
    ladyButton.textContent = '旋转查看模型';
    message.textContent = '';
    return;
  }
  panel.hidden = false;
  ladyButton.disabled = true;
  try {
    if (!display) {
      message.textContent = '正在读取角色模型…';
      const [{studio}, {GLTFLoader, MeshoptDecoder}, {AnimationMixer}] = await Promise.all([
        import('../site/studio.js'), import('../site/vendor/viewer-tools.js'), import('three')
      ]);
      const model = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync(modelURL);
      const mixer = new AnimationMixer(model.scene);
      mixer.clipAction(model.animations[0]).play();
      mixer.update(0);
      model.scene.updateMatrixWorld(true);
      display = studio(panel.querySelector('canvas'), {interactive: true});
      await display.environmentReady;
      display.show(model.scene, {direction:[-0.8,0.15,-1],background:'#e1e2da',shadows:false});
    }
    let width = 0, height = 0;
    const draw = () => {
      if (width !== panel.clientWidth || height !== panel.clientHeight) {
        width = panel.clientWidth; height = panel.clientHeight;
        display.resize(width, height);
      }
      display.draw();
      frame = requestAnimationFrame(draw);
    };
    draw();
    ladyButton.textContent = '收起 3D 视图';
    message.textContent = '拖动旋转，滚轮或双指缩放。';
  } catch {
    panel.hidden = true;
    display = null;
    message.textContent = '三维预览加载失败，可重试或下载 GLB。';
  } finally {
    ladyButton.disabled = false;
  }
};
const zhouButton = document.querySelector('[data-view=zhou]');
zhouButton.onclick = () => {
  const panel = document.querySelector('#zhou-view');
  if (!panel.hidden) {
    panel.replaceChildren();
    panel.hidden = true;
    zhouButton.textContent = '在本页打开作者 3D 视图';
    return;
  }
  const frame = document.createElement('iframe');
  frame.src = 'https://sketchfab.com/models/7d9cf13e036e45a09cc97e49f12a3f0b/embed';
  frame.title = '周黎輝 · Puzzle 发布的 Sketchfab 查看器';
  frame.allowFullscreen = true;
  panel.replaceChildren(frame);
  panel.hidden = false;
  zhouButton.textContent = '收起作者 3D 视图';
};
