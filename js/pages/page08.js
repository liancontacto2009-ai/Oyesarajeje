import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 8,
  title: 'Un ramo para ti',
  render() {
    const data = CONFIG.page08;
    const charmsHtml = data.flowers
      .map(
        (f, i) => `
          <button type="button" class="flower-charm flower-charm--lg" data-flower-idx="${i}" aria-pressed="false">
            ${escapeHtml(f.name)}
          </button>
        `
      )
      .join('');

    return `
      <article class="p08-wrap">
        <header class="section-head section-head--center">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p08-stack">
          <div class="kawaii-box kawaii-box--milk p08-bouquet-bar">
            <div class="p08-bouquet-art">
              ${kawaiiImg('doily-round.webp', 'p08-bouquet-doily')}
              ${kawaiiImg('flowers-pastel.webp', 'p08-bouquet-img gentle-float', 'Ramo de dos florecitas pastel')}
            </div>

            <div class="p08-bouquet-controls">
              <div class="p08-charms">${charmsHtml}</div>
              <span class="pixel-badge" data-p08-count>0/${data.flowers.length} LEÍDAS</span>
            </div>
          </div>

          <section class="kawaii-box p08-letter-card" data-p08-card aria-live="polite">
            <div class="p08-letter-card__empty" data-p08-empty>
              <span class="hand-note">${escapeHtml(data.defaultPrompt)}</span>
            </div>

            <div class="p08-letter-card__content" data-p08-content hidden>
              <div class="p08-letter-card__head">
                <span class="hand-note" data-p08-flower-name></span>
                ${kawaiiImg('ribbon-soft-bow.webp', 'p08-letter-card__bow')}
              </div>
              <div class="p08-letter-card__body" data-p08-flower-body></div>
              <div class="p08-letter-card__closing" data-p08-flower-closing></div>
            </div>
          </section>
        </div>
      </article>
    `;
  },
  mount(container) {
    const flowers = CONFIG.page08.flowers;
    const readSet = new Set();
    const emptyEl = container.querySelector('[data-p08-empty]');
    const contentEl = container.querySelector('[data-p08-content]');
    const nameEl = container.querySelector('[data-p08-flower-name]');
    const bodyEl = container.querySelector('[data-p08-flower-body]');
    const closingEl = container.querySelector('[data-p08-flower-closing]');
    const countEl = container.querySelector('[data-p08-count]');

    container.querySelectorAll('[data-flower-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.flowerIdx);
        const item = flowers[idx];
        if (!item) return;

        container.querySelectorAll('[data-flower-idx]').forEach((b) => {
          b.classList.remove('is-active');
          b.setAttribute('aria-pressed', 'false');
        });
        btn.classList.add('is-active', 'is-read');
        btn.setAttribute('aria-pressed', 'true');
        readSet.add(idx);

        emptyEl.hidden = true;
        contentEl.hidden = false;
        contentEl.classList.remove('is-pop');
        void contentEl.offsetWidth;
        contentEl.classList.add('is-pop');

        nameEl.textContent = item.name;
        bodyEl.innerHTML = (item.paragraphs || [])
          .map((p) => `<p>${escapeHtml(p)}</p>`)
          .join('');
        closingEl.innerHTML = (item.closing || [])
          .map((line) => `<p class="hand-note hand-note--ink">${escapeHtml(line)}</p>`)
          .join('');

        countEl.textContent = `${readSet.size}/${flowers.length} LEÍDAS`;
      });
    });
  },
};
