import { CONFIG } from '../config.js?v28';
import { escapeHtml, renderBunnySlot } from '../components/media.js?v28';
import { kawaiiImg, kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 25,
  title: 'Despedida',
  render() {
    const data = CONFIG.page25;
    const paragraphsHtml = data.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    return `
      <article class="p25-closing">
        <div style="display:flex;align-items:center;justify-content:space-between;gap:1rem;flex-wrap:wrap;">
          <div>
            ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
            ${data.title ? `<h1 class="page-title" style="margin-top:0.35rem;">${escapeHtml(data.title)}</h1>` : ''}
          </div>
          ${kawaiiImg('kawaii-wings-ribbon.webp', 'p25-wings')}
        </div>

        <div class="kawaii-box">${paragraphsHtml}</div>

        ${kawaiiDivider('divider-wings.webp', 'kawaii-divider--sm')}

        <div class="p25-foot">
          <div>
            <p class="hand-note hand-note--ink" style="font-size:1.45rem;">${escapeHtml(data.signature)}</p>
            <p class="hand-note hand-note--sm">${escapeHtml(data.dateNote)}</p>
            <div style="margin-top:0.75rem;">
              <button type="button" class="btn btn--primary" data-restart>« ${escapeHtml(data.restartLabel)}</button>
            </div>
          </div>

          ${renderBunnySlot('p25-bunny', true)}
        </div>
      </article>
    `;
  },
  mount(container, ctx) {
    const wings = container.querySelector('.p25-wings');
    if (wings) wings.style.width = '92px';
    container.querySelector('[data-restart]')?.addEventListener('click', () => ctx.navigate(1));
  },
};
