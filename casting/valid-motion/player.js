import { AnimationMixer } from 'three';
import { studio } from '../../site/studio.js';
import { GLTFLoader, MeshoptDecoder } from '../../site/vendor/viewer-tools.js';

const panel = document.getElementById('motion-preview');
const canvas = panel.querySelector('canvas');
const choices = document.getElementById('motion');
const play = document.getElementById('play-motion');
const status = document.getElementById('motion-status');
let viewer, mixer, current, clips, previousTime;
function resize() {
  if (viewer) viewer.resize(Math.max(1, panel.clientWidth), Math.max(1, panel.clientHeight));
}
function selectClip() {
  if (!mixer) return;
  current?.stop();
  current = mixer.clipAction(clips.find(clip => clip.name === choices.value));
  current.reset().play();
}
function draw(now) {
  if (panel.hidden) return;
  mixer.update(Math.min((now - previousTime) / 1000, 0.1));
  previousTime = now;
  viewer.draw();
  requestAnimationFrame(draw);
}
choices.addEventListener('change', selectClip);
new ResizeObserver(resize).observe(panel);
play.addEventListener('click', async () => {
  if (!panel.hidden) {
    panel.hidden = true;
    play.textContent = '播放动作';
    return;
  }
  play.disabled = true;
  try {
    if (!viewer) {
      status.textContent = '正在加载模型…';
      const model = await new GLTFLoader().setMeshoptDecoder(MeshoptDecoder).loadAsync('valid-casual.glb');
      clips = model.animations;
      mixer = new AnimationMixer(model.scene);
      const next = studio(canvas, {interactive:true});
      await next.environmentReady;
      next.show(model.scene, {direction:[0.22,0.04,1],margin:1.23,background:'#e2e2e2',shadows:false});
      viewer = next;
      selectClip();
    }
    panel.hidden = false;
    play.textContent = '收起预览';
    status.textContent = '';
    resize();
    previousTime = performance.now();
    requestAnimationFrame(draw);
  } catch (err) {
    status.textContent = '加载失败，可重试或下载 GLB 查看。';
    console.error(err);
  } finally { play.disabled = false; }
});
