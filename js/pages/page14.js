import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';

export default {
  id: 13,
  title: 'Un rompecabezas',
  render() {
    const data = CONFIG.page14;
    return `
      <article>
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p14-layout">
          <div class="p14-board-frame">
            <div class="p14-grid" data-puzzle-grid role="group" aria-label="Tablero del rompecabezas 3 por 3"></div>
          </div>

          <div>
            <span class="pixel-badge" data-puzzle-moves>MOVIMIENTOS: 0</span>

            <div class="p14-controls">
              <button type="button" class="btn btn--soft" data-puzzle-shuffle>Mezclar</button>
              <button type="button" class="btn btn--ghost" data-puzzle-preview-btn>Ver guía</button>
            </div>

            <div class="p14-preview" data-puzzle-preview hidden aria-label="Imagen de referencia"></div>

            <section class="kawaii-box kawaii-box--milk" data-puzzle-solved hidden style="margin-top:1rem;" aria-live="polite">
              ${data.solvedTitle ? `<h2 style="font-size:1.25rem;margin-bottom:0.4rem;">${escapeHtml(data.solvedTitle)}</h2>` : ''}
              <p class="p14-solved-msg">${escapeHtml(data.solvedMessage)}</p>
            </section>
          </div>
        </div>
      </article>
    `;
  },
  mount(container) {
    const data = CONFIG.page14;
    const grid = container.querySelector('[data-puzzle-grid]');
    const movesEl = container.querySelector('[data-puzzle-moves]');
    const shuffleBtn = container.querySelector('[data-puzzle-shuffle]');
    const previewBtn = container.querySelector('[data-puzzle-preview-btn]');
    const previewEl = container.querySelector('[data-puzzle-preview]');
    const solvedBox = container.querySelector('[data-puzzle-solved]');

    const activeSrc = data.photoSrc;
    let order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
    let selectedPos = null;
    let moves = 0;

    const isSolved = () => order.every((tileIdx, pos) => tileIdx === pos);

    const renderBoard = () => {
      movesEl.textContent = `MOVIMIENTOS: ${moves}`;
      previewEl.style.backgroundImage = `url("${activeSrc}")`;
      const solved = isSolved();
      grid.classList.toggle('is-solved', solved);
      solvedBox.hidden = !solved;

      grid.innerHTML = order
        .map((tileIdx, pos) => {
          const col = tileIdx % 3;
          const row = Math.floor(tileIdx / 3);
          return `
            <button
              type="button"
              class="p14-tile ${selectedPos === pos ? 'is-selected' : ''}"
              data-pos="${pos}"
              style="background-image:url('${activeSrc}');background-position:${col * 50}% ${row * 50}%;"
              aria-label="Pieza ${pos + 1}"
              ${solved ? 'disabled' : ''}
            ></button>
          `;
        })
        .join('');

      grid.querySelectorAll('[data-pos]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (isSolved()) return;
          const pos = Number(btn.dataset.pos);
          if (selectedPos === null) {
            selectedPos = pos;
            renderBoard();
            return;
          }
          if (selectedPos === pos) {
            selectedPos = null;
            renderBoard();
            return;
          }
          [order[selectedPos], order[pos]] = [order[pos], order[selectedPos]];
          selectedPos = null;
          moves += 1;
          renderBoard();
        });
      });
    };

    const shuffle = () => {
      order = [0, 1, 2, 3, 4, 5, 6, 7, 8];
      do {
        for (let i = order.length - 1; i > 0; i -= 1) {
          const j = Math.floor(Math.random() * (i + 1));
          [order[i], order[j]] = [order[j], order[i]];
        }
      } while (isSolved());
      selectedPos = null;
      moves = 0;
      renderBoard();
    };

    shuffleBtn?.addEventListener('click', shuffle);
    previewBtn?.addEventListener('click', () => {
      previewEl.hidden = !previewEl.hidden;
      previewBtn.textContent = previewEl.hidden ? 'Ver guía' : 'Ocultar guía';
    });

    shuffle();
  },
};
