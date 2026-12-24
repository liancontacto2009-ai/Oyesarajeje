import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

const SLICE_FILLS = ['#FFFCFC', '#FFE8F0', '#FFD6E6', '#EAE3EC', '#FFF3F7'];

function buildWheelSvg(segments) {
  const n = segments.length;
  const cx = 160;
  const cy = 160;
  const r = 148;
  const step = (2 * Math.PI) / n;

  const slices = segments
    .map((seg, i) => {
      const a0 = i * step - Math.PI / 2;
      const a1 = a0 + step;
      const x0 = cx + r * Math.cos(a0);
      const y0 = cy + r * Math.sin(a0);
      const x1 = cx + r * Math.cos(a1);
      const y1 = cy + r * Math.sin(a1);
      const mid = (a0 + a1) / 2;
      const tx = cx + r * 0.62 * Math.cos(mid);
      const ty = cy + r * 0.62 * Math.sin(mid);
      const deg = (mid * 180) / Math.PI;
      const fill = SLICE_FILLS[i % SLICE_FILLS.length];

      return `
        <path d="M${cx} ${cy} L${x0.toFixed(2)} ${y0.toFixed(2)} A${r} ${r} 0 0 1 ${x1.toFixed(2)} ${y1.toFixed(2)} Z"
          fill="${fill}" stroke="#F4A3BF" stroke-width="1.6"/>
        <text x="${tx.toFixed(2)}" y="${ty.toFixed(2)}"
          fill="#665157" font-size="12" font-weight="700" font-family="M PLUS Rounded 1c, sans-serif"
          text-anchor="middle" dominant-baseline="middle"
          transform="rotate(${deg.toFixed(1)} ${tx.toFixed(2)} ${ty.toFixed(2)})">
          ${escapeHtml(seg.label)}
        </text>
      `;
    })
    .join('');

  return `
    <svg class="p12-wheel-svg" viewBox="0 0 320 320" data-wheel-svg aria-label="Ruleta de sorpresas">
      ${slices}
      <circle cx="${cx}" cy="${cy}" r="${r}" fill="none" stroke="#F4A3BF" stroke-width="4"/>
    </svg>
  `;
}

export default {
  id: 12,
  title: 'Ruleta de sorpresas',
  render() {
    const data = CONFIG.page12;
    return `
      <article>
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p12-layout">
          <div class="p12-wheel-col">
            <div class="p12-wheel-stage">
              ${kawaiiImg('doily-round.webp', 'p12-doily')}
              <svg class="p12-pointer" viewBox="0 0 24 28" fill="none" aria-hidden="true">
                <path d="M12 26 L3 6 Q12 10 21 6 Z" fill="#F4A3BF" stroke="#665157" stroke-width="1.5" stroke-linejoin="round"/>
              </svg>
              ${buildWheelSvg(data.segments)}
              ${kawaiiImg('heart-glossy.webp', 'p12-hub-heart')}
            </div>
            <button type="button" class="btn btn--primary" data-spin-btn>Girar ruleta</button>
          </div>

          <aside class="kawaii-box p12-prize-card" aria-live="polite">
            <span class="pixel-badge" data-wheel-kicker>0/${data.segments.length} PREMIOS</span>
            <h2 class="p12-prize-title" data-wheel-label hidden></h2>

            <p class="p12-prize-empty" data-wheel-empty>
              Pulsa el botón para girar la ruleta y descubrir tu premio.
            </p>

            <figure class="p12-prize-figure" data-wheel-figure hidden>
              <img
                class="p12-prize-img"
                src=""
                alt=""
                data-wheel-img
              />
              <figcaption class="hand-note hand-note--sm p12-prize-zoom-hint">
                toca la imagen para verla en grande
              </figcaption>
            </figure>

            <div class="p12-history" data-wheel-history hidden></div>
          </aside>
        </div>
      </article>
    `;
  },
  mount(container, ctx) {
    const segments = CONFIG.page12.segments;
    const wheel = container.querySelector('[data-wheel-svg]');
    const spinBtn = container.querySelector('[data-spin-btn]');
    const kicker = container.querySelector('[data-wheel-kicker]');
    const labelEl = container.querySelector('[data-wheel-label]');
    const emptyEl = container.querySelector('[data-wheel-empty]');
    const figureEl = container.querySelector('[data-wheel-figure]');
    const imgEl = container.querySelector('[data-wheel-img]');
    const historyEl = container.querySelector('[data-wheel-history]');

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rotation = 0;
    let spinning = false;
    let timer = null;
    let nextOrder = 0;
    const unlocked = [];
    let activeIdx = null;

    const showPrize = (idx) => {
      const picked = segments[idx];
      if (!picked) return;
      activeIdx = idx;
      kicker.textContent = `PREMIO ${idx + 1}/${segments.length}`;
      labelEl.hidden = false;
      labelEl.textContent = picked.label;
      emptyEl.hidden = true;
      figureEl.hidden = false;
      imgEl.src = picked.image;
      imgEl.alt = picked.alt || picked.label;
      figureEl.classList.remove('is-pop');
      void figureEl.offsetWidth;
      figureEl.classList.add('is-pop');
      renderUnlocked();
    };

    const renderUnlocked = () => {
      if (!unlocked.length) return;
      historyEl.hidden = false;
      historyEl.innerHTML = unlocked
        .map(
          (i) => `
            <button type="button" class="p12-chip ${i === activeIdx ? 'is-active' : ''}" data-show-prize="${i}">
              ${escapeHtml(segments[i].label)}
            </button>
          `
        )
        .join('');
      historyEl.querySelectorAll('[data-show-prize]').forEach((btn) => {
        btn.addEventListener('click', () => showPrize(Number(btn.dataset.showPrize)));
      });
    };

    figureEl?.addEventListener('click', () => {
      if (activeIdx === null) return;
      const picked = segments[activeIdx];
      if (picked && typeof ctx.openLightbox === 'function') {
        ctx.openLightbox(picked.image, picked.label);
      }
    });

    spinBtn?.addEventListener('click', () => {
      if (spinning || !segments.length) return;
      spinning = true;
      spinBtn.disabled = true;

      // Orden exacto solicitado: 1 -> 2 -> 3 -> 4 -> 5 (y vuelve a empezar al completar los 5)
      const chosen = nextOrder % segments.length;
      nextOrder += 1;

      const sliceAngle = 360 / segments.length;
      const targetOffset = (360 - (chosen * sliceAngle + sliceAngle / 2)) % 360;
      const currentMod = ((rotation % 360) + 360) % 360;
      const delta = (targetOffset - currentMod + 360) % 360;
      const extraTurns = reducedMotion ? 0 : (4 + (nextOrder % 2)) * 360;

      rotation += extraTurns + delta;
      wheel.style.transform = `rotate(${rotation}deg)`;

      timer = setTimeout(() => {
        if (!unlocked.includes(chosen)) unlocked.push(chosen);
        showPrize(chosen);
        spinning = false;
        spinBtn.disabled = false;
        spinBtn.textContent =
          unlocked.length < segments.length ? 'Girar siguiente premio' : 'Girar otra vez';
      }, reducedMotion ? 60 : 3850);
    });

    return () => clearTimeout(timer);
  },
};
