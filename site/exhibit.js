import {cases, featuredNumbers} from './exhibit-data.js';

const motion = matchMedia('(prefers-reduced-motion: reduce)');
const video = document.querySelector('#exhibit-video');
const motionButton = document.querySelector('#exhibit-motion');
let pausedByUser = false;
let inView = false;

function playPreview(preview) {
  preview.src ||= preview.dataset.src;
  return preview.play();
}

function syncScene() {
  if (!inView || document.hidden || (motion.matches && !pausedByUser) || pausedByUser === 'paused') {
    video.pause();
    return;
  }
  playPreview(video).catch(() => {
    delete video.dataset.playing;
    motionButton.hidden = true;
  });
}
video.addEventListener('playing', () => {
  video.dataset.playing = '';
  motionButton.hidden = false;
  motionButton.textContent = '暂停';
  motionButton.setAttribute('aria-label', '暂停蜂鸟动态预览');
});
motionButton.addEventListener('click', () => {
  pausedByUser = video.paused ? 'playing' : 'paused';
  if (pausedByUser === 'paused') {
    motionButton.textContent = '播放';
    motionButton.setAttribute('aria-label', '播放蜂鸟动态预览');
  }
  syncScene();
});
new IntersectionObserver(([entry]) => {
  inView = entry.isIntersecting;
  syncScene();
}).observe(video);
document.addEventListener('visibilitychange', syncScene);
motion.addEventListener('change', () => {
  pausedByUser = false;
  if (motion.matches) {
    delete video.dataset.playing;
    motionButton.hidden = true;
  }
  syncScene();
});

export function mountExhibit(catalog, labels, openAsset) {
  const byNumber = new Map(catalog.map(asset => [asset.number, asset]));
  const nav = document.querySelector('#featured-nav');
  const groups = document.querySelector('#featured-groups');
  for (const [category, numbers] of Object.entries(featuredNumbers)) {
    const jump = document.createElement('a');
    jump.href = '#featured-' + category;
    jump.textContent = labels[category];
    nav.append(jump);
    const section = document.createElement('section');
    section.id = 'featured-' + category;
    section.className = 'featured-group';
    section.innerHTML = '<header><h3></h3><a>查看分类 ↗</a></header><div class="featured-row"></div>';
    section.querySelector('h3').textContent = labels[category];
    const browse = section.querySelector('a');
    browse.href = '?category=' + category + '#library';
    browse.setAttribute('aria-label', '查看全部' + labels[category]);
    const row = section.querySelector('.featured-row');
    numbers.forEach((number, index) => {
      const asset = byNumber.get(number);
      if (!asset) return;
      const card = document.createElement('a');
      card.className = 'featured-card';
      card.href = '?asset=' + number;
      card.dataset.number = number;
      card.innerHTML = '<span class="featured-image"><img alt="" loading="lazy" decoding="async"></span><span class="featured-meta"></span><strong></strong>';
      card.querySelector('img').src = asset.preview;
      card.querySelector('.featured-meta').textContent = number;
      card.querySelector('strong').textContent = asset.name;
      const live = index === 0 && asset.format === 'GLB';
      if (live) {
        const label = document.createElement('span');
        label.className = 'featured-tag';
        label.textContent = '▶ 3D 环绕';
        card.querySelector('.featured-image').append(label);
      }
      card.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        openAsset(asset, live);
      });
      row.append(card);
    });
    groups.append(section);
  }
}

const shelf = document.querySelector('#case-cards');
for (const item of cases) {
  const card = document.createElement('a');
  card.className = 'case-card';
  card.href = './cases/' + item.id + '/';
  card.innerHTML = '<span class="case-art"><img alt="" loading="lazy" decoding="async"><video muted loop playsinline preload="none" aria-hidden="true"></video></span><strong></strong><span class="case-origin"></span>';
  card.querySelector('img').src = './cases/media/' + item.id + '.webp';
  card.querySelector('strong').textContent = item.title;
  card.querySelector('.case-origin').textContent = item.name + ' · Theo Tillberg';
  const clip = card.querySelector('video');
  clip.dataset.src = './cases/media/' + item.id + '.mp4';
  card.addEventListener('pointerenter', event => {
    if (event.pointerType !== 'mouse' || motion.matches) return;
    playPreview(clip).catch(() => delete clip.dataset.playing);
  });
  clip.addEventListener('playing', () => { clip.dataset.playing = ''; });
  card.addEventListener('pointerleave', () => {
    clip.pause();
    delete clip.dataset.playing;
  });
  motion.addEventListener('change', () => {
    if (!motion.matches) return;
    clip.pause();
    delete clip.dataset.playing;
  });
  shelf.append(card);
}
