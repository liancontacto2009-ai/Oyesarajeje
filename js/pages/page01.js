import { CONFIG } from '../config.js?v28';
import { escapeHtml, renderPhotoPiece, bindPhotoPieces, renderBunnySlot } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 1,
  title: 'Portada',
  render() {
    const data = CONFIG.page01;
    const linesHtml = data.lines.map((line) => `<p>${escapeHtml(line)}</p>`).join('');

    return `
      <article class="p01-cover">
        <div class="p01-visual">
          ${kawaiiImg('bubble-3hearts.webp', 'p01-bubble')}
          <span class="p01-visual__tape" aria-hidden="true"></span>
          ${renderPhotoPiece({
            src: data.photo.src,
            alt: data.photo.alt,
            caption: data.photo.caption,
            style: 'polaroid',
            tilt: 'tilt-left',
            aspect: 'aspect-4-5',
            placeholder: false,
          })}
        </div>

        <div class="p01-copy">
          ${data.handNote ? `<span class="kawaii-kicker">${escapeHtml(data.handNote)}</span>` : ''}
          <h1 class="p01-title">${escapeHtml(data.title)}</h1>
          <div class="p01-lines">${linesHtml}</div>

          <div class="p01-actions">
            <button type="button" class="btn btn--primary" data-continue>
              <span>${escapeHtml(data.cta)}</span>
            </button>
            ${renderBunnySlot('p01-bunny', true)}
          </div>
        </div>
      </article>
    `;
  },
  mount(container, ctx) {
    bindPhotoPieces(container, ctx.openLightbox);
    container.querySelector('[data-continue]')?.addEventListener('click', () => ctx.navigate(2));
  },
};
