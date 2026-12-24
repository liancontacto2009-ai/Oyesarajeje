import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 9,
  title: 'Si te tuviera que describir en palabras',
  render() {
    const data = CONFIG.page09;
    const slipsHtml = data.notes
      .map((_, i) => `<span class="jar-slip-mini" data-jar-slip="${i}"></span>`)
      .join('');

    return `
      <article class="p09-wrap">
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p09-layout">
          <div class="p09-jar-col">
            <button type="button" class="kawaii-jar-btn" data-draw-note aria-label="${escapeHtml(data.buttonLabel)}">
              <span class="kawaii-jar__lid" aria-hidden="true"></span>
              ${kawaiiImg('ribbon-soft-bow.webp', 'kawaii-jar__bow')}
              <span class="kawaii-jar__glass" aria-hidden="true">${slipsHtml}</span>
            </button>
            <button type="button" class="btn btn--primary" data-draw-note>${escapeHtml(data.buttonLabel)}</button>
          </div>

          <div class="kawaii-box p09-slip-card" aria-live="polite">
            ${kawaiiImg('bubble-1heart.webp', 'p09-slip-bubble')}
            <span class="pixel-badge" style="align-self:flex-start;" data-slip-index>0/${data.notes.length} PALABRAS</span>
            <p class="p09-prompt hand-note hand-note--ink" data-slip-text>
              Toca el frasco para sacar el primer papel
            </p>
            <div class="p09-collected" data-slip-collected hidden></div>
          </div>
        </div>
      </article>
    `;
  },
  mount(container) {
    const notes = CONFIG.page09.notes;
    let bag = [];
    let drawnWords = [];

    const indexEl = container.querySelector('[data-slip-index]');
    const textEl = container.querySelector('[data-slip-text]');
    const collectedEl = container.querySelector('[data-slip-collected]');
    const miniSlips = [...container.querySelectorAll('[data-jar-slip]')];

    const refill = () => {
      bag = notes.map((_, i) => i);
      for (let i = bag.length - 1; i > 0; i -= 1) {
        const j = Math.floor(Math.random() * (i + 1));
        [bag[i], bag[j]] = [bag[j], bag[i]];
      }
      drawnWords = [];
      miniSlips.forEach((s) => s.classList.remove('is-drawn'));
    };
    refill();

    const draw = () => {
      if (!notes.length) return;
      if (bag.length === 0) {
        refill();
      }
      const nextIdx = bag.pop();
      const word = notes[nextIdx];
      drawnWords.push(word);

      // Visualmente saca un papelito del frasco
      const visualSlip = miniSlips[drawnWords.length - 1];
      if (visualSlip) visualSlip.classList.add('is-drawn');

      indexEl.textContent = `PALABRA ${drawnWords.length}/${notes.length}`;
      textEl.className = 'p09-word';
      textEl.textContent = word;
      // Reinicia pequeña animación de entrada
      void textEl.offsetWidth;
      textEl.classList.add('is-pop');

      collectedEl.hidden = false;
      collectedEl.innerHTML = drawnWords
        .map((w) => `<span class="p09-tag">${escapeHtml(w)}</span>`)
        .join('');
    };

    container.querySelectorAll('[data-draw-note]').forEach((b) => b.addEventListener('click', draw));
  },
};
