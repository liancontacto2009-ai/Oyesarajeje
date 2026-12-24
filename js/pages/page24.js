import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg, kawaiiAnimatedBow } from '../components/kawaii.js?v28';

export default {
  id: 20,
  title: 'El último regalo',
  render() {
    const data = CONFIG.page24;
    return `
      <article class="p24-wrap">
        <header class="section-head section-head--center" style="margin-bottom:0;">
          ${kawaiiImg('ribbon-arch.webp', 'section-head__ribbon')}
          <h1 class="page-title">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <section class="kawaii-box kawaii-box--milk" data-p24-root style="width:100%;" aria-live="polite"></section>
      </article>
    `;
  },
  mount(container) {
    const data = CONFIG.page24;
    const root = container.querySelector('[data-p24-root]');
    let step = 0;

    const renderStep = () => {
      if (step < data.steps.length) {
        const icon =
          step === 0
            ? kawaiiAnimatedBow('p24-step-art')
            : step === 1
              ? kawaiiImg('heart-glossy.webp', 'p24-step-img')
              : kawaiiImg('ribbon-big-bow.webp', 'p24-step-img');

        root.innerHTML = `
          <div style="margin:0.75rem 0;display:flex;justify-content:center;">${icon}</div>
          <p class="hand-note" style="margin-bottom:0.85rem;">Paso ${step + 1} de ${data.steps.length}</p>
          <button type="button" class="btn btn--primary" data-p24-next>${escapeHtml(data.steps[step])}</button>
        `;
        const art = root.querySelector('.p24-step-art img, .p24-step-img');
        if (art) art.style.width = '78px';
        root.querySelector('[data-p24-next]')?.addEventListener('click', () => {
          step += 1;
          renderStep();
        });
        return;
      }

      root.innerHTML = `
        ${data.revealTitle ? `<h2 style="font-size:1.38rem;margin:0.5rem 0 0.6rem;">${escapeHtml(data.revealTitle)}</h2>` : ''}
        <p class="p24-final-msg">${escapeHtml(data.revealMessage)}</p>
        ${
          data.revealLinkUrl && data.revealLinkLabel
            ? `<div style="margin-top:1rem;">
                 <a class="btn btn--primary" href="${escapeHtml(data.revealLinkUrl)}" target="_blank" rel="noopener noreferrer">
                   ${escapeHtml(data.revealLinkLabel)} ↗
                 </a>
               </div>`
            : ''
        }
        <div style="margin-top:1rem;">
          <button type="button" class="btn btn--ghost" data-p24-reset>Volver a envolver</button>
        </div>
      `;
      root.querySelector('[data-p24-reset]')?.addEventListener('click', () => {
        step = 0;
        renderStep();
      });
    };

    renderStep();
  },
};
