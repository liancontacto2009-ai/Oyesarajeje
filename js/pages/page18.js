import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 18,
  title: 'Un cielo para ti',
  render() {
    const data = CONFIG.page18;
    const stars = data.stars;

    const linesHtml = stars
      .slice(0, -1)
      .map((s, i) => {
        const next = stars[i + 1];
        return `<line x1="${s.x * 6}" y1="${s.y * 3.3}" x2="${next.x * 6}" y2="${next.y * 3.3}" stroke="rgba(255,220,232,0.22)" stroke-width="1.2" stroke-dasharray="3 5"/>`;
      })
      .join('');

    const starsHtml = stars
      .map((s, i) => {
        const cx = s.x * 6;
        const cy = s.y * 3.3;
        return `
          <g class="sky-star" role="button" tabindex="0" data-star-idx="${i}" aria-label="${escapeHtml(s.label)}">
            <circle cx="${cx}" cy="${cy}" r="24" fill="transparent"/>
            <path d="M${cx} ${cy - 10} C${cx + 1} ${cy - 2.8} ${cx + 2.8} ${cy - 1} ${cx + 10} ${cy} C${cx + 2.8} ${cy + 1} ${cx + 1} ${cy + 2.8} ${cx} ${cy + 10} C${cx - 1} ${cy + 2.8} ${cx - 2.8} ${cy + 1} ${cx - 10} ${cy} C${cx - 2.8} ${cy - 1} ${cx - 1} ${cy - 2.8} ${cx} ${cy - 10} Z"
              fill="#FFDCE8" stroke="#FFF5F8" stroke-width="1.2"/>
          </g>
        `;
      })
      .join('');

    const dust = [
      [42, 48], [118, 224], [190, 92], [274, 240], [344, 66], [428, 198], [516, 86], [564, 250], [88, 178], [472, 266],
    ]
      .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.6" fill="rgba(255,245,248,0.5)"/>`)
      .join('');

    return `
      <article>
        <header class="section-head section-head--center">
          ${kawaiiImg('stars-trio.webp', '')}
          <h1 class="page-title" style="margin-top:0.25rem;">${escapeHtml(data.title)}</h1>
          <p class="section-head__desc">${escapeHtml(data.subtitle)}</p>
        </header>

        <div class="kawaii-box kawaii-box--milk">
          <div class="p18-sky">
            <svg viewBox="0 0 600 330" aria-label="Cielo nocturno con estrellas interactivas">
              <path d="M532 52 A20 20 0 1 1 512 72 A15 15 0 1 0 532 52 Z" fill="#FFE6F0"/>
              ${dust}
              ${linesHtml}
              ${starsHtml}
            </svg>
          </div>

          <div class="p18-caption" aria-live="polite">
            <div>
              <span class="hand-note" data-star-name>${escapeHtml(data.defaultCaption)}</span>
              <p style="margin-top:0.15rem;font-size:0.94rem;" data-star-msg hidden></p>
            </div>
            <span class="pixel-badge" data-star-count>0/${stars.length}</span>
          </div>
        </div>
      </article>
    `;
  },
  mount(container) {
    const starsImg = container.querySelector('img[src*="stars-trio"]');
    if (starsImg) starsImg.style.width = '112px';

    const stars = CONFIG.page18.stars;
    const visited = new Set();
    const nameEl = container.querySelector('[data-star-name]');
    const msgEl = container.querySelector('[data-star-msg]');
    const countEl = container.querySelector('[data-star-count]');

    const pick = (el) => {
      const idx = Number(el.dataset.starIdx);
      const item = stars[idx];
      if (!item) return;

      container.querySelectorAll('.sky-star').forEach((s) => s.classList.remove('is-active'));
      el.classList.add('is-active');
      visited.add(idx);
      nameEl.textContent = `⋆ ${item.label} ⋆`;
      msgEl.hidden = false;
      msgEl.textContent = item.message;
      countEl.textContent = `${visited.size}/${stars.length}`;
    };

    container.querySelectorAll('.sky-star').forEach((el) => {
      el.addEventListener('click', () => pick(el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          pick(el);
        }
      });
    });
  },
};
