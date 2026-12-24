import { CONFIG } from '../config.js?v28';
import { escapeHtml } from './media.js?v28';

export function createNavigation({ pages, onNavigate }) {
  const btnHome = document.getElementById('btn-home');
  const btnPrev = document.getElementById('btn-prev');
  const btnNext = document.getElementById('btn-next');
  const btnMenu = document.getElementById('btn-menu');
  const btnCloseMenu = document.getElementById('btn-close-menu');
  const sheetBackdrop = document.getElementById('sheet-backdrop');
  const mobileSheet = document.getElementById('mobile-sheet');
  const mobileIndexList = document.getElementById('mobile-index-list');
  const mobileChapter = document.getElementById('mobile-chapter');
  const sidebarList = document.getElementById('sidebar-list');
  const progressBar = document.getElementById('progress-bar');
  const progressFill = document.getElementById('progress-fill');
  const pageCounter = document.getElementById('page-counter');
  const headerChapter = document.getElementById('header-chapter');
  const footerFolio = document.getElementById('footer-folio');
  const stage = document.getElementById('page-stage');

  let currentPage = 1;
  let openChapterId = 'I';
  let sheetOpen = false;
  let sheetTimer = null;

  const pageMap = new Map(pages.map((p) => [p.id, p]));
  const pad = (n) => String(n).padStart(2, '0');

  function buildChaptersMarkup(expandAll = false) {
    return CONFIG.chapters
      .map((ch) => {
        const isOpen = expandAll || ch.id === openChapterId;
        const itemsHtml = ch.pages
          .map((id) => {
            const p = pageMap.get(id);
            if (!p) return '';
            const active = id === currentPage;
            return `
              <li>
                <button type="button" class="page-pill-link ${active ? 'is-active' : ''}" data-jump-page="${id}" ${active ? 'aria-current="page"' : ''}>
                  <span class="page-pill-link__num">${pad(id)}</span>
                  <span>${escapeHtml(p.title)}</span>
                </button>
              </li>
            `;
          })
          .join('');
        return `
          <div class="chap-box ${isOpen ? 'is-open' : ''}" data-chap-id="${ch.id}">
            <button type="button" class="chap-box__btn" data-toggle-chap="${ch.id}" aria-expanded="${isOpen}">
              <span>${escapeHtml(ch.short)}</span>
              <span aria-hidden="true">${isOpen ? '▾' : '▸'}</span>
            </button>
            <ul class="chap-box__list">${itemsHtml}</ul>
          </div>
        `;
      })
      .join('');
  }

  function renderIndexes() {
    sidebarList.innerHTML = buildChaptersMarkup(false);
    mobileIndexList.innerHTML = buildChaptersMarkup(true);
  }

  function openSheet() {
    if (sheetOpen) return;
    sheetOpen = true;
    clearTimeout(sheetTimer);
    sheetBackdrop.hidden = false;
    mobileSheet.hidden = false;
    mobileSheet.setAttribute('aria-hidden', 'false');
    btnMenu.setAttribute('aria-expanded', 'true');
    document.body.classList.add('is-sheet-open');
    requestAnimationFrame(() => {
      sheetBackdrop.classList.add('is-open');
      mobileSheet.classList.add('is-open');
      btnCloseMenu.focus();
    });
  }

  function closeSheet() {
    if (!sheetOpen) return;
    sheetOpen = false;
    sheetBackdrop.classList.remove('is-open');
    mobileSheet.classList.remove('is-open');
    mobileSheet.setAttribute('aria-hidden', 'true');
    btnMenu.setAttribute('aria-expanded', 'false');
    document.body.classList.remove('is-sheet-open');
    sheetTimer = setTimeout(() => {
      if (!sheetOpen) {
        sheetBackdrop.hidden = true;
        mobileSheet.hidden = true;
      }
    }, 340);
  }

  sidebarList.addEventListener('click', (e) => {
    const chapBtn = e.target.closest('[data-toggle-chap]');
    if (chapBtn) {
      const id = chapBtn.dataset.toggleChap;
      openChapterId = openChapterId === id ? '' : id;
      renderIndexes();
      return;
    }
    const jump = e.target.closest('[data-jump-page]');
    if (jump) onNavigate(Number(jump.dataset.jumpPage));
  });

  mobileIndexList.addEventListener('click', (e) => {
    const jump = e.target.closest('[data-jump-page]');
    if (!jump) return;
    closeSheet();
    onNavigate(Number(jump.dataset.jumpPage));
  });

  function update(pageNum) {
    currentPage = pageNum;
    const total = pages.length;
    const pct = (pageNum / total) * 100;
    const pageMeta = pageMap.get(pageNum);
    const chapter = CONFIG.chapters.find((c) => c.pages.includes(pageNum));

    if (chapter) openChapterId = chapter.id;

    progressFill.style.width = `${pct}%`;
    progressBar.setAttribute('aria-valuenow', String(pageNum));
    pageCounter.textContent = `${pad(pageNum)}/${pad(total)}`;
    footerFolio.textContent = `PÁG. ${pad(pageNum)}`;
    headerChapter.textContent = chapter ? `capítulo ${chapter.id}` : '';
    if (mobileChapter) {
      mobileChapter.textContent = chapter
        ? `capítulo ${chapter.id} · pág. ${pad(pageNum)}/${pad(total)}`
        : `pág. ${pad(pageNum)}/${pad(total)}`;
    }

    btnPrev.disabled = pageNum <= 1;
    btnNext.disabled = pageNum >= total;

    renderIndexes();

    document.title = pageMeta
      ? `${pad(pageNum)} · ${pageMeta.title} — ${CONFIG.meta.siteTitle}`
      : `୨୧ ${CONFIG.meta.siteTitle}`;
  }

  btnHome.addEventListener('click', () => {
    closeSheet();
    onNavigate(1);
  });
  btnPrev.addEventListener('click', () => { if (currentPage > 1) onNavigate(currentPage - 1); });
  btnNext.addEventListener('click', () => { if (currentPage < pages.length) onNavigate(currentPage + 1); });
  btnMenu.addEventListener('click', () => (sheetOpen ? closeSheet() : openSheet()));
  btnCloseMenu.addEventListener('click', closeSheet);
  sheetBackdrop.addEventListener('click', closeSheet);

  // Navegación por teclado (PC)
  document.addEventListener('keydown', (e) => {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || document.activeElement?.isContentEditable) return;

    if (e.key === 'Escape' && sheetOpen) {
      closeSheet();
      return;
    }
    if (sheetOpen) return;

    const lightbox = document.getElementById('photo-lightbox');
    if (lightbox && !lightbox.hidden) return;
    const activeModal = document.querySelector('[data-gift-modal]:not([hidden])');
    if (activeModal) return;

    if (e.key === 'ArrowRight' && currentPage < pages.length) onNavigate(currentPage + 1);
    else if (e.key === 'ArrowLeft' && currentPage > 1) onNavigate(currentPage - 1);
  });

  // Gestos táctiles de deslizamiento horizontal en celular (sin interferir con video ni juegos)
  let touchStartX = 0;
  let touchStartY = 0;
  let touchTracking = false;

  stage.addEventListener(
    'touchstart',
    (e) => {
      if (e.touches.length !== 1 || sheetOpen) return;
      const target = e.target;
      if (target.closest('video, .p14-grid, .p12-wheel-svg, .p07-carousel, input, textarea')) {
        touchTracking = false;
        return;
      }
      touchStartX = e.touches[0].clientX;
      touchStartY = e.touches[0].clientY;
      touchTracking = true;
    },
    { passive: true }
  );

  stage.addEventListener(
    'touchend',
    (e) => {
      if (!touchTracking || e.changedTouches.length !== 1) return;
      touchTracking = false;
      const dx = e.changedTouches[0].clientX - touchStartX;
      const dy = e.changedTouches[0].clientY - touchStartY;
      // Solo dispara si el gesto es claramente horizontal (> 68px)
      if (Math.abs(dx) > 68 && Math.abs(dx) > Math.abs(dy) * 1.65) {
        if (dx < 0 && currentPage < pages.length) onNavigate(currentPage + 1);
        else if (dx > 0 && currentPage > 1) onNavigate(currentPage - 1);
      }
    },
    { passive: true }
  );

  renderIndexes();
  return { update, closeSheet };
}
