import { CONFIG } from '../config.js?v28';

export function escapeHtml(value = '') {
  return String(value)
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

const FRAME_OVERLAYS = {
  'lace-frame': './assets/kawaii/frame-lace-rect.webp',
  'lace-circle': './assets/kawaii/frame-lace-circle.webp',
  'heart-bow': './assets/kawaii/frame-heart-bow.webp',
  'oval-bow': './assets/kawaii/frame-oval-bow.webp',
  'corner-bows': './assets/kawaii/frame-corner-bows.webp',
};

export function renderPhotoPiece(photo, extraClass = '') {
  const style = photo.style || 'polaroid';
  const tilt = photo.tilt || '';
  const isOverlayFrame = Object.prototype.hasOwnProperty.call(FRAME_OVERLAYS, style);
  const aspect = isOverlayFrame ? '' : photo.aspect || 'aspect-4-5';
  const src = photo.src || '';
  const alt = escapeHtml(photo.alt || 'Fotografía');
  const caption = photo.caption ? escapeHtml(photo.caption) : '';
  const safeSrc = escapeHtml(src);
  const allowPlaceholder = photo.placeholder !== false;

  const overlayHtml = isOverlayFrame
    ? `<img class="photo-piece__lace-overlay" src="${FRAME_OVERLAYS[style]}" alt="" aria-hidden="true" loading="lazy" decoding="async" />`
    : '';

  const placeholderHtml = allowPlaceholder
    ? `<div class="photo-placeholder" data-photo-placeholder ${src ? 'hidden' : ''}>
         <span class="photo-placeholder__heart" aria-hidden="true">⋆</span>
         <span class="photo-placeholder__label">Tu fotito aquí</span>
         <span class="photo-placeholder__path">${safeSrc || 'js/config.js'}</span>
       </div>`
    : '';

  const mediaInner = `
    ${
      src
        ? `<img
             class="photo-piece__img"
             src="${safeSrc}"
             alt="${alt}"
             loading="lazy"
             decoding="async"
             data-photo-img
             data-photo-caption="${caption}"
           />`
        : ''
    }
    ${placeholderHtml}
  `;

  return `
    <figure class="photo-piece photo-piece--${style} ${tilt} ${extraClass}" data-photo-piece>
      <div class="photo-piece__stage ${aspect}">
        <div class="photo-piece__media ${isOverlayFrame ? 'photo-piece__media--inset' : aspect}">
          ${mediaInner}
        </div>
        ${overlayHtml}
      </div>
      ${caption ? `<figcaption class="photo-piece__caption">${caption}</figcaption>` : ''}
    </figure>
  `;
}

export function bindPhotoPieces(container, openLightbox) {
  container.querySelectorAll('[data-photo-piece]').forEach((piece) => {
    const img = piece.querySelector('[data-photo-img]');
    const placeholder = piece.querySelector('[data-photo-placeholder]');
    if (!img) return;

    const showPlaceholder = () => {
      if (placeholder) {
        img.hidden = true;
        placeholder.hidden = false;
      }
      piece.classList.remove('photo-piece--clickable');
    };

    const enableLightbox = () => {
      if (img.naturalWidth === 0) {
        showPlaceholder();
        return;
      }
      img.hidden = false;
      if (placeholder) placeholder.remove();
      if (typeof openLightbox === 'function') {
        piece.classList.add('photo-piece--clickable');
        piece.addEventListener('click', () => {
          openLightbox(img.currentSrc || img.src, img.dataset.photoCaption || '');
        });
      }
    };

    img.addEventListener('error', showPlaceholder, { once: true });
    if (img.complete) {
      if (img.naturalWidth > 0) enableLightbox();
      else showPlaceholder();
    } else {
      img.addEventListener('load', enableLightbox, { once: true });
    }
  });
}

/**
 * Renderiza el dibujo original del conejito directamente (ya integrado, sin placeholder).
 */
export function renderBunnySlot(extraClass = '', animated = true) {
  const { src, alt } = CONFIG.assets.bunny;
  return `
    <div class="bunny-slot ${animated ? 'gentle-float' : ''} ${extraClass}">
      <img
        class="bunny-slot__img"
        src="${escapeHtml(src)}"
        alt="${escapeHtml(alt)}"
        loading="lazy"
        decoding="async"
      />
    </div>
  `;
}
