import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 17,
  title: 'Para el futuro',
  render() {
    const data = CONFIG.page20;
    const cardsHtml = data.wishes
      .map(
        (w) => `
          <div class="p20-wish">
            <span class="pixel-badge">${escapeHtml(w.label)}</span>
            <p class="p20-wish__text">${escapeHtml(w.text)}</p>
          </div>
        `
      )
      .join('');

    return `
      <article class="p20-wrap">
        <header class="section-head section-head--center">
          <h1 class="page-title">${escapeHtml(data.title)}</h1>
        </header>

        ${kawaiiDivider('divider-heart.webp', 'kawaii-divider--sm')}

        <div class="p20-grid">${cardsHtml}</div>
      </article>
    `;
  },
  mount() {},
};
