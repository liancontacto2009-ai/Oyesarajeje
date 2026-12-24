import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 6,
  title: 'Cosas que aprecio de ti',
  render() {
    const data = CONFIG.page06;
    const isOdd = data.items.length % 2 === 1;
    const listHtml = data.items
      .map((_, idx) => {
        const num = String(idx + 1).padStart(2, '0');
        const isFinal = isOdd && idx === data.items.length - 1;
        return `
          <li class="${isFinal ? 'p06-li--final' : ''}">
            <button type="button" class="p06-item ${isFinal ? 'p06-item--final' : ''}" data-appreciate-idx="${idx}" aria-expanded="false">
              <span class="p06-item__num">${num}</span>
              <span data-appreciate-body><span class="p06-item__veil">toca para descubrir</span></span>
            </button>
          </li>
        `;
      })
      .join('');

    return `
      <article>
        <div class="p06-head-row">
          <header class="section-head" style="margin-bottom:0;">
            ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
            <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
            ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
          </header>

          <div style="display:flex;align-items:center;gap:0.6rem;">
            <span class="pixel-badge" data-p06-count>0/${data.items.length}</span>
            <button type="button" class="btn btn--soft" data-p06-toggle>Revelar todas</button>
          </div>
        </div>

        ${kawaiiDivider('divider-mini-hearts.webp')}

        <ol class="p06-list">${listHtml}</ol>
      </article>
    `;
  },
  mount(container) {
    const items = CONFIG.page06.items;
    const revealed = new Set();
    const countEl = container.querySelector('[data-p06-count]');
    const toggleBtn = container.querySelector('[data-p06-toggle]');

    const renderRow = (btn, idx, open) => {
      const body = btn.querySelector('[data-appreciate-body]');
      btn.setAttribute('aria-expanded', String(open));
      body.innerHTML = open
        ? `<span class="p06-item__text">${escapeHtml(items[idx])}</span>`
        : `<span class="p06-item__veil">toca para descubrir</span>`;
    };

    const syncMeta = () => {
      countEl.textContent = `${revealed.size}/${items.length}`;
      toggleBtn.textContent = revealed.size === items.length ? 'Ocultar lista' : 'Revelar todas';
    };

    container.querySelectorAll('[data-appreciate-idx]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const idx = Number(btn.dataset.appreciateIdx);
        const willOpen = !revealed.has(idx);
        if (willOpen) revealed.add(idx);
        else revealed.delete(idx);
        renderRow(btn, idx, willOpen);
        syncMeta();
      });
    });

    toggleBtn?.addEventListener('click', () => {
      const revealAll = revealed.size < items.length;
      container.querySelectorAll('[data-appreciate-idx]').forEach((btn) => {
        const idx = Number(btn.dataset.appreciateIdx);
        if (revealAll) revealed.add(idx);
        else revealed.delete(idx);
        renderRow(btn, idx, revealAll);
      });
      syncMeta();
    });
  },
};
