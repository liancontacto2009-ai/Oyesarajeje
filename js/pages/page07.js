import { CONFIG } from '../config.js?v28';
import { escapeHtml, renderPhotoPiece, bindPhotoPieces } from '../components/media.js?v28';
import { kawaiiDivider, kawaiiImg } from '../components/kawaii.js?v28';

function renderCarousel(slides, entryIdx) {
  const first = slides[0];
  const dotsHtml = slides
    .map(
      (s, i) => `
        <button
          type="button"
          class="p07-dot ${i === 0 ? 'is-active' : ''}"
          data-slide-dot="${i}"
          aria-label="Ver banner ${i + 1}: ${escapeHtml(s.tag || '')}"
          aria-pressed="${i === 0}"
        ></button>
      `
    )
    .join('');

  return `
    <div class="p07-carousel" data-carousel="${entryIdx}">
      <div class="p07-carousel__frame">
        ${kawaiiImg('ribbon-soft-bow.webp', 'p07-carousel__bow')}

        <button type="button" class="p07-arrow p07-arrow--prev" data-slide-prev aria-label="Banner anterior">
          ‹
        </button>

        <div class="p07-carousel__viewport" data-slide-zoom role="button" tabindex="0" aria-label="Ampliar banner actual">
          <img
            class="p07-carousel__img"
            src="${escapeHtml(first.src)}"
            alt="${escapeHtml(first.alt || '')}"
            loading="lazy"
            decoding="async"
            data-slide-img
          />
        </div>

        <button type="button" class="p07-arrow p07-arrow--next" data-slide-next aria-label="Siguiente banner">
          ›
        </button>
      </div>

      <div class="p07-carousel__bar">
        <span class="hand-note hand-note--sm" data-slide-tag>${escapeHtml(first.tag || '')}</span>
        <div class="p07-carousel__dots">${dotsHtml}</div>
        <span class="pixel-badge" data-slide-counter>1 / ${slides.length}</span>
      </div>
    </div>
  `;
}

export default {
  id: 7,
  title: 'Algunas tonterías de antes',
  render() {
    const data = CONFIG.page07;
    const entriesHtml = data.entries
      .map((entry, idx) => {
        const mediaHtml = Array.isArray(entry.slides) && entry.slides.length
          ? renderCarousel(entry.slides, idx)
          : `<div class="p07-media">${renderPhotoPiece(entry.photo)}</div>`;

        return `
          <section class="p07-entry">
            <div class="p07-entry__card kawaii-box kawaii-box--milk">
              <div class="p07-entry__meta">
                <span class="pixel-badge p07-entry__date">${escapeHtml(entry.date)}</span>
                <h2 class="p07-entry__title">${escapeHtml(entry.title)}</h2>
                ${entry.comment ? `<p class="p07-entry__comment">${escapeHtml(entry.comment)}</p>` : ''}
              </div>
              ${mediaHtml}
            </div>
          </section>
        `;
      })
      .join('');

    return `
      <article class="p07-wrap">
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        ${kawaiiDivider('divider-swag.webp', 'kawaii-divider--left')}

        <div class="p07-timeline">${entriesHtml}</div>
      </article>
    `;
  },
  mount(container, ctx) {
    bindPhotoPieces(container, ctx.openLightbox);

    container.querySelectorAll('[data-carousel]').forEach((el) => {
      const entryIdx = Number(el.dataset.carousel);
      const slides = CONFIG.page07.entries[entryIdx]?.slides || [];
      if (!slides.length) return;

      let current = 0;
      const imgEl = el.querySelector('[data-slide-img]');
      const tagEl = el.querySelector('[data-slide-tag]');
      const counterEl = el.querySelector('[data-slide-counter]');
      const zoomEl = el.querySelector('[data-slide-zoom]');
      const dots = [...el.querySelectorAll('[data-slide-dot]')];

      const updateSlide = (nextIdx) => {
        current = (nextIdx + slides.length) % slides.length;
        const s = slides[current];
        imgEl.src = s.src;
        imgEl.alt = s.alt || '';
        imgEl.classList.remove('is-pop');
        void imgEl.offsetWidth;
        imgEl.classList.add('is-pop');
        if (tagEl) tagEl.textContent = s.tag || '';
        if (counterEl) counterEl.textContent = `${current + 1} / ${slides.length}`;
        dots.forEach((d, i) => {
          d.classList.toggle('is-active', i === current);
          d.setAttribute('aria-pressed', String(i === current));
        });
      };

      el.querySelector('[data-slide-prev]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        updateSlide(current - 1);
      });
      el.querySelector('[data-slide-next]')?.addEventListener('click', (e) => {
        e.stopPropagation();
        updateSlide(current + 1);
      });
      dots.forEach((d, i) => d.addEventListener('click', () => updateSlide(i)));

      const openCurrent = () => {
        const s = slides[current];
        if (s && typeof ctx.openLightbox === 'function') {
          ctx.openLightbox(s.src, s.tag || s.alt || '');
        }
      };

      zoomEl?.addEventListener('click', openCurrent);
      zoomEl?.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          openCurrent();
        }
      });

      // Swipe táctil propio dentro del carrusel de banners
      let sx = 0;
      let sy = 0;
      el.addEventListener(
        'touchstart',
        (e) => {
          if (e.touches.length !== 1) return;
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
        },
        { passive: true }
      );
      el.addEventListener(
        'touchend',
        (e) => {
          if (e.changedTouches.length !== 1) return;
          const dx = e.changedTouches[0].clientX - sx;
          const dy = e.changedTouches[0].clientY - sy;
          if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.3) {
            updateSlide(dx < 0 ? current + 1 : current - 1);
          }
        },
        { passive: true }
      );
    });
  },
};
