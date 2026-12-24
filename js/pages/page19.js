import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg, kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 19,
  title: 'Cosas que nunca te dije (por suerte)',
  render() {
    const data = CONFIG.page19;
    const paragraphsHtml = data.paragraphs.map((p) => `<p>${escapeHtml(p)}</p>`).join('');

    return `
      <article>
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
        </header>

        <div class="p19-spread">
          <aside class="p19-margin">
            ${data.marginDate ? `<span class="pixel-badge">${escapeHtml(data.marginDate)}</span>` : ''}
            ${
              data.marginQuote
                ? `<div class="p19-bubble">
                     <p class="hand-note hand-note--ink">${escapeHtml(data.marginQuote)}</p>
                   </div>`
                : ''
            }
            ${kawaiiImg('kawaii-chibi-sticker.webp', 'p19-chibi')}
          </aside>

          <div class="kawaii-box" style="line-height:1.82;">
            ${paragraphsHtml}
            ${kawaiiDivider('divider-swag.webp', 'kawaii-divider--left')}
          </div>
        </div>
      </article>
    `;
  },
  mount() {},
};
