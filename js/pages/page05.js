import { CONFIG } from '../config.js?v28';
import { escapeHtml, renderPhotoPiece, bindPhotoPieces } from '../components/media.js?v28';
import { kawaiiImg, kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 5,
  title: 'Un álbum especial',
  render() {
    const data = CONFIG.page05;
    const [p1, p2, p3, p4] = data.photos;

    return `
      <article class="p05-wrap">
        <header class="section-head section-head--center">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p05-album">
          <!-- Fila superior: las 2 capturas verticales lado a lado sin recorte -->
          <div class="p05-row-portraits">
            <div class="p05-item p05-item--1">
              ${renderPhotoPiece(p1)}
            </div>
            <div class="p05-item p05-item--2">
              ${renderPhotoPiece(p2)}
            </div>
          </div>

          ${kawaiiDivider('divider-mini-hearts.webp', 'kawaii-divider--sm')}

          <!-- Sección inferior: las 2 capturas horizontales a ancho cómodo para leerse completas -->
          <div class="p05-row-wide">
            <div class="p05-item p05-item--3">
              ${kawaiiImg('ribbon-soft-bow.webp', 'p05-corner-bow')}
              ${renderPhotoPiece(p3)}
            </div>
            <div class="p05-item p05-item--4">
              ${renderPhotoPiece(p4)}
            </div>
          </div>
        </div>
      </article>
    `;
  },
  mount(container, ctx) {
    bindPhotoPieces(container, ctx.openLightbox);
  },
};
