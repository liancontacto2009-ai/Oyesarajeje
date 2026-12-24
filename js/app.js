import { PAGES } from './pages/registry.js?v28';
import { createNavigation } from './components/navigation.js?v28';
import { initBgm } from './components/bgm.js?v28';

const viewport = document.getElementById('page-viewport');
const stage = document.getElementById('page-stage');
const lightbox = document.getElementById('photo-lightbox');
const lightboxImg = document.getElementById('lightbox-img');
const lightboxCaption = document.getElementById('lightbox-caption');

let activePageNum = null;
let activeCleanup = null;
let transitionTimer = null;

function clampPage(num) {
  const n = Number(num);
  if (!Number.isFinite(n)) return 1;
  return Math.max(1, Math.min(PAGES.length, Math.round(n)));
}

function parseHashPage() {
  const match = window.location.hash.match(/^#\/?(\d{1,2})$/);
  return match ? clampPage(match[1]) : 1;
}

function formatHash(pageNum) {
  return `#/${String(pageNum).padStart(2, '0')}`;
}

function openLightbox(src, caption = '') {
  if (!src) return;
  lightboxImg.src = src;
  lightboxImg.alt = caption || 'Fotografía ampliada';
  lightboxCaption.textContent = caption || '';
  lightboxCaption.hidden = !caption;
  lightbox.hidden = false;
  lightbox.querySelector('[data-close-lightbox]')?.focus();
}

function closeLightbox() {
  if (lightbox.hidden) return;
  lightbox.hidden = true;
  lightboxImg.src = '';
}

lightbox.addEventListener('click', (e) => {
  if (e.target.closest('[data-close-lightbox]')) closeLightbox();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !lightbox.hidden) closeLightbox();
});

const bgm = initBgm();

const navigation = createNavigation({
  pages: PAGES,
  onNavigate: (targetPage) => navigateTo(targetPage, true),
});

function mountPage(pageNum, direction = 1) {
  const page = PAGES[pageNum - 1];
  if (!page) return;

  if (typeof activeCleanup === 'function') {
    try { activeCleanup(); } catch {}
    activeCleanup = null;
  }

  viewport.querySelectorAll('video, audio').forEach((media) => {
    try { media.pause(); } catch {}
  });

  viewport.innerHTML = page.render();
  viewport.classList.remove('page-leave', 'page-enter', 'page-enter--back');
  void viewport.offsetWidth;
  viewport.classList.add(direction < 0 ? 'page-enter--back' : 'page-enter');

  if (typeof page.mount === 'function') {
    const cleanup = page.mount(viewport, {
      navigate: (n) => navigateTo(n, true),
      openLightbox,
    });
    if (typeof cleanup === 'function') activeCleanup = cleanup;
  }

  activePageNum = pageNum;
  navigation.update(pageNum);
  bgm.onPageChange();
  window.scrollTo({ top: 0, behavior: 'auto' });
  stage.focus({ preventScroll: true });
}

function navigateTo(target, updateHash = true) {
  const nextPage = clampPage(target);
  if (nextPage === activePageNum) return;

  const direction = activePageNum === null ? 1 : nextPage >= activePageNum ? 1 : -1;

  if (updateHash) {
    const desiredHash = formatHash(nextPage);
    if (window.location.hash !== desiredHash) {
      window.location.hash = desiredHash;
      return;
    }
  }

  clearTimeout(transitionTimer);

  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (activePageNum === null || reducedMotion) {
    mountPage(nextPage, direction);
    return;
  }

  viewport.classList.add('page-leave');
  transitionTimer = setTimeout(() => mountPage(nextPage, direction), 180);
}

window.addEventListener('hashchange', () => navigateTo(parseHashPage(), false));

const initial = parseHashPage();
if (!window.location.hash) {
  window.history.replaceState(null, '', formatHash(initial));
}
navigateTo(initial, false);
