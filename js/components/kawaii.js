import { escapeHtml } from './media.js?v28';

const KAWAII_BASE = './assets/kawaii';

export function kawaiiImg(file, extraClass = '', alt = '') {
  return `<img class="kawaii-sticker ${extraClass}" src="${KAWAII_BASE}/${escapeHtml(file)}" alt="${escapeHtml(alt)}" ${alt ? '' : 'aria-hidden="true"'} loading="lazy" decoding="async" />`;
}

export function kawaiiDivider(file, extraClass = '') {
  return `
    <div class="kawaii-divider ${extraClass}" aria-hidden="true">
      <img class="kawaii-divider__img" src="${KAWAII_BASE}/${escapeHtml(file)}" alt="" loading="lazy" decoding="async" />
    </div>
  `;
}

export function kawaiiAnimatedBow(extraClass = '') {
  return `
    <picture class="${extraClass}" aria-hidden="true" style="display:inline-flex;">
      <source srcset="${KAWAII_BASE}/bow-static.webp" media="(prefers-reduced-motion: reduce)" />
      <img class="kawaii-sticker" src="${KAWAII_BASE}/bow-animated.gif" alt="" loading="lazy" decoding="async" />
    </picture>
  `;
}
