import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';

export default {
  id: 19,
  title: 'Una Navidad en miniatura',
  render() {
    const data = CONFIG.page23;
    const total = data.ornaments.length;

    const ornamentsHtml = data.ornaments
      .map(
        (o, i) => `
          <g class="ornament-btn" role="button" tabindex="0" data-ornament-idx="${i}" aria-label="Bola navideña ${i + 1}" aria-pressed="false">
            <circle cx="${o.cx}" cy="${o.cy}" r="18" fill="transparent"/>
            <circle class="orn-core" cx="${o.cx}" cy="${o.cy}" r="6.5" fill="#FFFCFC" stroke="#F4A3BF" stroke-width="1.9"/>
          </g>
        `
      )
      .join('');

    const heartsProgress = data.ornaments
      .map((_, i) => `<span class="p23-prog-dot" data-prog-dot="${i}" aria-hidden="true">☆</span>`)
      .join('');

    const snowDots = [
      [38, 34], [86, 56], [134, 28], [202, 42], [268, 30], [322, 58], [362, 34],
      [62, 102], [230, 86], [298, 100], [344, 128], [46, 152],
    ]
      .map(([x, y]) => `<circle class="snow-dot" cx="${x}" cy="${y}" r="2.6" fill="#FFFCFC"/>`)
      .join('');

    return `
      <article>
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p23-layout">
          <div class="p23-globe" data-diorama>
            <svg class="p23-scene-svg" viewBox="0 0 400 265" fill="none" aria-label="Escena navideña kawaii en miniatura">
              <path d="M0 222 Q110 204 215 218 T400 212 L400 265 L0 265 Z" fill="#FFFCFC" stroke="#F4A3BF" stroke-width="1.8"/>
              <path d="M342 40 A14 14 0 1 1 328 54 A11 11 0 1 0 342 40 Z" fill="#F9B8CE"/>

              <rect x="137" y="205" width="14" height="22" rx="3" fill="#E4B8C4" stroke="#665157" stroke-width="1.4"/>
              <path d="M144 60 L98 130 H120 L86 172 H112 L78 210 H210 L176 172 H202 L168 130 H190 Z"
                fill="#FFE3EE" stroke="#665157" stroke-width="1.7" stroke-linejoin="round"/>
              <path d="M144 43 L147.5 53 L158 54 L150 61 L152.5 71 L144 65 L135.5 71 L138 61 L130 54 L140.5 53 Z"
                fill="#FFE8B5" stroke="#665157" stroke-width="1.4" stroke-linejoin="round"/>

              <rect x="248" y="156" width="84" height="62" rx="6" fill="#FFFCFC" stroke="#665157" stroke-width="1.6"/>
              <path d="M236 160 L290 116 L344 160 Z" fill="#FFD6E6" stroke="#665157" stroke-width="1.6" stroke-linejoin="round"/>
              <rect x="260" y="182" width="18" height="36" rx="4" fill="#FFEAF2" stroke="#665157" stroke-width="1.4"/>
              <rect class="cottage-window" role="button" tabindex="0" data-cottage-window aria-label="Encender luz de la ventana"
                x="294" y="176" width="24" height="22" rx="4" fill="#EAE3EC" stroke="#665157" stroke-width="1.4"/>
              <line x1="306" y1="176" x2="306" y2="198" stroke="#665157" stroke-width="1.2"/>
              <line x1="294" y1="187" x2="318" y2="187" stroke="#665157" stroke-width="1.2"/>

              ${ornamentsHtml}
              ${snowDots}
            </svg>

            <div style="margin-top:0.7rem;display:flex;justify-content:space-between;align-items:center;gap:0.65rem;flex-wrap:wrap;">
              <span class="pixel-badge" data-p23-lit>0/${total} BOLAS</span>
              <button type="button" class="btn btn--soft" data-snow-toggle aria-pressed="false" style="min-height:34px;padding:0.3rem 0.8rem;font-size:0.78rem;">Nieve: no</button>
            </div>
          </div>

          <aside class="kawaii-box p23-reward-card" aria-live="polite">
            <div class="p23-pending" data-p23-pending>
              <span class="hand-note">${escapeHtml(data.pendingTitle)}</span>
              <p class="p23-pending__text" data-p23-status>${escapeHtml(data.pendingHint)}</p>
              <div class="p23-prog-row">${heartsProgress}</div>
            </div>

            <div class="p23-complete" data-p23-complete hidden>
              ${data.completeTitle ? `<span class="pixel-badge">${escapeHtml(data.completeTitle)}</span>` : ''}
              <figure class="p23-reward-figure" data-p23-zoom role="button" tabindex="0" aria-label="Ver imagen en grande">
                <img
                  class="p23-reward-img"
                  src="${escapeHtml(data.rewardImage)}"
                  alt="${escapeHtml(data.rewardAlt)}"
                  loading="lazy"
                  decoding="async"
                />
                <figcaption class="hand-note hand-note--sm" style="margin-top:0.3rem;text-align:center;">
                  toca para ver en grande
                </figcaption>
              </figure>
            </div>
          </aside>
        </div>
      </article>
    `;
  },
  mount(container, ctx) {
    const data = CONFIG.page23;
    const total = data.ornaments.length;
    const diorama = container.querySelector('[data-diorama]');
    const snowBtn = container.querySelector('[data-snow-toggle]');
    const cottageWin = container.querySelector('[data-cottage-window]');
    const litEl = container.querySelector('[data-p23-lit]');
    const statusEl = container.querySelector('[data-p23-status]');
    const pendingBox = container.querySelector('[data-p23-pending]');
    const completeBox = container.querySelector('[data-p23-complete]');
    const zoomBox = container.querySelector('[data-p23-zoom]');
    const progDots = [...container.querySelectorAll('[data-prog-dot]')];
    const litSet = new Set();

    const activate = (el) => {
      const idx = Number(el.dataset.ornamentIdx);
      if (litSet.has(idx)) return;
      el.classList.add('is-lit');
      el.setAttribute('aria-pressed', 'true');
      litSet.add(idx);

      const count = litSet.size;
      litEl.textContent = `${count}/${total} BOLAS`;
      progDots.forEach((d, i) => {
        const filled = i < count;
        d.classList.toggle('is-lit', filled);
        d.textContent = filled ? '★' : '☆';
      });

      const remaining = total - count;
      if (remaining > 0) {
        statusEl.textContent =
          remaining === 1 ? 'Falta 1 bola por encender' : `Faltan ${remaining} bolas por encender`;
      } else {
        pendingBox.hidden = true;
        completeBox.hidden = false;
        completeBox.classList.add('is-pop');
      }
    };

    container.querySelectorAll('[data-ornament-idx]').forEach((el) => {
      el.addEventListener('click', () => activate(el));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          activate(el);
        }
      });
    });

    const toggleWin = () => {
      cottageWin.classList.toggle('is-warm');
    };
    cottageWin?.addEventListener('click', toggleWin);
    cottageWin?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        toggleWin();
      }
    });

    snowBtn?.addEventListener('click', () => {
      const active = diorama.classList.toggle('is-snowing');
      snowBtn.setAttribute('aria-pressed', String(active));
      snowBtn.textContent = active ? 'Nieve: sí ❄' : 'Nieve: no';
    });

    const openReward = () => {
      if (typeof ctx.openLightbox === 'function') {
        ctx.openLightbox(data.rewardImage, '');
      }
    };
    zoomBox?.addEventListener('click', openReward);
    zoomBox?.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openReward();
      }
    });
  },
};
