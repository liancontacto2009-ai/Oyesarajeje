import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 3,
  title: 'Una carta para ti tonta',
  render() {
    const data = CONFIG.page03;
    const paragraphsHtml = data.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    return `
      <article class="p03-wrap">
        <header class="section-head section-head--center">
          ${kawaiiImg('ribbon-arch.webp', 'section-head__ribbon')}
          <h1 class="page-title">${escapeHtml(data.title)}</h1>
        </header>

        <button type="button" class="p03-envelope" data-open-letter aria-expanded="false">
          <span class="p03-envelope__flap" aria-hidden="true"></span>
          ${kawaiiImg('heart-glossy.webp', 'p03-seal-img')}
          <p class="hand-note hand-note--ink">${escapeHtml(data.envelopePrompt)}</p>
        </button>

        <section class="p03-letter" data-letter-sheet hidden aria-label="Contenido de la carta">
          ${kawaiiImg('lace-top.webp', 'p03-letter__lace')}
          <div class="p03-letter__top">
            <span class="hand-note">${escapeHtml(data.greeting)}</span>
            ${data.dateLabel ? `<span class="kawaii-kicker">${escapeHtml(data.dateLabel)}</span>` : ''}
          </div>

          <div class="p03-letter__body">${paragraphsHtml}</div>

          <div class="p03-letter__foot">
            <span class="hand-note hand-note--ink">${escapeHtml(data.signature)}</span>
            <div style="display:flex;align-items:center;gap:0.75rem;">
              ${kawaiiImg('ribbon-soft-bow.webp', '')}
              <button type="button" class="btn btn--ghost" data-close-letter>Guardar en el sobre</button>
            </div>
          </div>
        </section>
      </article>
    `;
  },
  mount(container) {
    const envelope = container.querySelector('[data-open-letter]');
    const sheet = container.querySelector('[data-letter-sheet]');
    const closeBtn = container.querySelector('[data-close-letter]');
    const bow = container.querySelector('img[src*="ribbon-soft-bow"]');
    if (bow) bow.style.width = '64px';

    envelope?.addEventListener('click', () => {
      envelope.hidden = true;
      envelope.setAttribute('aria-expanded', 'true');
      sheet.hidden = false;
    });
    closeBtn?.addEventListener('click', () => {
      sheet.hidden = true;
      envelope.hidden = false;
      envelope.setAttribute('aria-expanded', 'false');
      envelope.focus();
    });
  },
};
