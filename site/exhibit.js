import {cases, featuredNumbers} from './exhibit-data.js?v=20261209-gallery';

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

function showcaseCard({href, title, description, preview, label, kind}) {
  const card = document.createElement('a');
  card.className = 'showcase-card ' + kind;
  card.href = href;
  card.innerHTML = '<span class="showcase-art"><img alt="" loading="lazy" decoding="async"><span class="showcase-label"></span></span><strong></strong><span class="showcase-meta"></span>';
  card.querySelector('img').src = preview;
  card.querySelector('.showcase-label').textContent = label;
  card.querySelector('strong').textContent = title;
  card.querySelector('.showcase-meta').textContent = description;
  return card;
}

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
    for (const number of numbers) {
      const asset = byNumber.get(number);
      if (!asset) continue;
      const live = asset.format === 'GLB' || Boolean(asset.volume);
      const card = showcaseCard({
        href: '?asset=' + number + (live ? '&preview=1' : ''),
        title: asset.name,
        description: number + ' · ' + labels[category],
        preview: asset.preview,
        label: asset.volume ? '体积预览' : live ? '3D 环绕' : '查看素材',
        kind: 'featured-card',
      });
      card.dataset.number = number;
      card.addEventListener('click', event => {
        if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
        event.preventDefault();
        openAsset(asset, live);
      });
      row.append(card);
    }
    groups.append(section);
  }
}

const shelf = document.querySelector('#case-cards');
for (const item of cases) {
  const card = showcaseCard({
    href: './cases/' + item.id + '/',
    title: item.title,
    description: item.id + ' · ' + item.name,
    preview: './cases/media/' + item.id + '.webp',
    label: '进入交互',
    kind: 'case-card',
  });
  if (item.clip) {
    const clip = document.createElement('video');
    clip.muted = true;
    clip.loop = true;
    clip.playsInline = true;
    clip.preload = 'none';
    clip.setAttribute('aria-hidden', 'true');
    clip.dataset.src = './cases/media/' + item.id + '.mp4';
    card.querySelector('.showcase-art').prepend(clip);
    const play = () => {
      if (!motion.matches) playPreview(clip).catch(stop);
    };
    const stop = () => {
      clip.pause();
      delete clip.dataset.playing;
    };
    card.addEventListener('pointerenter', event => {
      if (event.pointerType === 'mouse') play();
    });
    card.addEventListener('pointerleave', stop);
    card.addEventListener('focus', play);
    card.addEventListener('blur', stop);
    clip.addEventListener('playing', () => { clip.dataset.playing = ''; });
    motion.addEventListener('change', () => { if (motion.matches) stop(); });
  }
  shelf.append(card);
}
