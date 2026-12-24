import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 11,
  title: '¿Cuánto nos conocemos?',
  render() {
    const data = CONFIG.page11;
    return `
      <article>
        <header class="section-head section-head--center">
          ${kawaiiImg('ribbon-arch.webp', 'section-head__ribbon')}
          <h1 class="page-title">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <section class="mini-win p11-booklet">
          <div class="mini-win__bar">
            <span>quiz_amistad.exe</span>
            <span class="mini-win__dots" aria-hidden="true">─ □ ×</span>
          </div>
          <div class="mini-win__body" data-quiz-root aria-live="polite"></div>
        </section>
      </article>
    `;
  },
  mount(container) {
    const { questions, finishMessage } = CONFIG.page11;
    const root = container.querySelector('[data-quiz-root]');
    let index = 0;
    let score = 0;
    let answered = false;

    const renderQuestion = () => {
      answered = false;
      if (index >= questions.length) {
        root.innerHTML = `
          <span class="pixel-badge">RESULTADO</span>
          <h2 style="font-size:1.5rem;margin:0.55rem 0;">${score} de ${questions.length} aciertos</h2>
          ${finishMessage ? `<p>${escapeHtml(finishMessage)}</p>` : ''}
          <div style="margin-top:1.1rem;">
            <button type="button" class="btn btn--primary" data-quiz-restart>Jugar otra vez</button>
          </div>
        `;
        root.querySelector('[data-quiz-restart]')?.addEventListener('click', () => {
          index = 0;
          score = 0;
          renderQuestion();
        });
        return;
      }

      const q = questions[index];
      const hearts = questions
        .map((_, i) => `<span class="${i < index ? 'is-done' : i === index ? 'is-current' : ''}">♥</span>`)
        .join('');

      const optionsHtml = q.options
        .map((opt, i) => `<button type="button" class="p11-option" data-opt="${i}">${escapeHtml(opt)}</button>`)
        .join('');

      root.innerHTML = `
        <div class="p11-hearts" aria-label="Pregunta ${index + 1} de ${questions.length}">${hearts}</div>
        <span class="hand-note hand-note--sm">Pregunta ${index + 1} de ${questions.length}</span>
        <h2 style="font-size:1.2rem;margin-top:0.25rem;">${escapeHtml(q.prompt)}</h2>
        <div class="p11-options">${optionsHtml}</div>
        <div class="p11-feedback" data-quiz-feedback hidden></div>
      `;

      root.querySelectorAll('[data-opt]').forEach((btn) => {
        btn.addEventListener('click', () => {
          if (answered) return;
          answered = true;
          const chosen = Number(btn.dataset.opt);
          const ok = chosen === q.correctIndex;
          if (ok) score += 1;

          root.querySelectorAll('[data-opt]').forEach((b, i) => {
            b.disabled = true;
            if (i === q.correctIndex) b.classList.add('is-correct');
            else if (i === chosen) b.classList.add('is-wrong');
          });

          const fb = root.querySelector('[data-quiz-feedback]');
          fb.hidden = false;
          fb.innerHTML = `
            <div>
              <span class="hand-note">${ok ? '¡Sí, exacto!' : 'Nop, casi…'}</span>
              ${q.note ? `<p style="font-size:0.86rem;color:var(--color-ink-muted);margin-top:0.15rem;">${escapeHtml(q.note)}</p>` : ''}
            </div>
            <button type="button" class="btn btn--primary" data-quiz-next>
              ${index + 1 < questions.length ? 'Siguiente »' : 'Ver resultado'}
            </button>
          `;
          fb.querySelector('[data-quiz-next]')?.addEventListener('click', () => {
            index += 1;
            renderQuestion();
          });
        });
      });
    };

    renderQuestion();
  },
};
