import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 10,
  title: 'Feliz cumpleaños',
  render() {
    const data = CONFIG.page10;
    const count = Math.max(1, Math.min(6, data.candlesCount || 5));

    const candlesHtml = Array.from({ length: count }, (_, i) => `
      <button type="button" class="kawaii-candle" data-candle="${i}" aria-label="Vela ${i + 1}, encendida">
        <span class="kawaii-candle__flame" aria-hidden="true"></span>
        <span class="kawaii-candle__stick" aria-hidden="true"></span>
      </button>
    `).join('');

    const paragraphs = Array.isArray(data.wishParagraphs)
      ? data.wishParagraphs
      : data.wishMessage
        ? [data.wishMessage]
        : [];
    const bodyHtml = paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    return `
      <article class="p10-wrap">
        <header class="section-head section-head--center" style="margin-bottom:0.2rem;">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p10-cake-stage">
          <div class="p10-candles-row">${candlesHtml}</div>
          ${kawaiiImg('kawaii-cake.webp', 'p10-cake-img', 'Pastel kawaii de cumpleaños')}
        </div>

        <div style="display:flex;gap:0.65rem;flex-wrap:wrap;justify-content:center;">
          <button type="button" class="btn btn--primary" data-blow-all>Soplar todas las velas</button>
          <button type="button" class="btn btn--soft" data-relight hidden>Volver a encender</button>
        </div>

        <section class="kawaii-box kawaii-box--milk p10-wish-card" data-birthday-wish hidden aria-live="polite">
          ${data.wishHeading ? `<h2 class="p10-wish-card__title">${escapeHtml(data.wishHeading)}</h2>` : ''}
          <div class="p10-wish-card__body">${bodyHtml}</div>
          ${data.wishSignature ? `<p class="hand-note" style="margin-top:0.8rem;">${escapeHtml(data.wishSignature)}</p>` : ''}
        </section>
      </article>
    `;
  },
  mount(container) {
    const candles = [...container.querySelectorAll('[data-candle]')];
    const blowBtn = container.querySelector('[data-blow-all]');
    const relightBtn = container.querySelector('[data-relight]');
    const wishBox = container.querySelector('[data-birthday-wish]');
    const timers = [];

    const sync = () => {
      const allOut = candles.every((c) => c.classList.contains('is-out'));
      wishBox.hidden = !allOut;
      relightBtn.hidden = !allOut;
      blowBtn.hidden = allOut;
    };

    candles.forEach((c) => {
      c.addEventListener('click', () => {
        c.classList.toggle('is-out');
        const out = c.classList.contains('is-out');
        c.setAttribute('aria-label', `Vela ${Number(c.dataset.candle) + 1}, ${out ? 'apagada' : 'encendida'}`);
        sync();
      });
    });

    blowBtn?.addEventListener('click', () => {
      candles.forEach((c, idx) => {
        timers.push(setTimeout(() => {
          c.classList.add('is-out');
          c.setAttribute('aria-label', `Vela ${idx + 1}, apagada`);
          sync();
        }, idx * 110));
      });
    });

    relightBtn?.addEventListener('click', () => {
      candles.forEach((c, idx) => {
        c.classList.remove('is-out');
        c.setAttribute('aria-label', `Vela ${idx + 1}, encendida`);
      });
      sync();
    });

    return () => timers.forEach(clearTimeout);
  },
};
