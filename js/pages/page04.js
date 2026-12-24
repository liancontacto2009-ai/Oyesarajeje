import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiImg } from '../components/kawaii.js?v28';

export default {
  id: 4,
  title: 'Un regalo para ti',
  render() {
    const data = CONFIG.page04;
    return `
      <article class="p04-wrap">
        <header class="section-head section-head--center">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title">${escapeHtml(data.title)}</h1>
          <p class="section-head__desc">${escapeHtml(data.subtitle)}</p>
        </header>

        <div class="p04-stage">
          <div class="p04-box-col">
            <button type="button" class="kawaii-gift" data-gift-btn aria-haspopup="dialog" aria-expanded="false" aria-label="${escapeHtml(data.boxHint)}">
              ${kawaiiImg('ribbon-big-bow.webp', 'kawaii-gift__bow')}
              <span class="kawaii-gift__lid" aria-hidden="true"></span>
              <span class="kawaii-gift__base" aria-hidden="true"></span>
            </button>
            <span class="hand-note" data-gift-status>${escapeHtml(data.boxHint)}</span>
          </div>
        </div>

        <!-- Popup cutre estilo MS Paint rosita: CERO transiciones, corte seco -->
        <div class="paint-modal" data-gift-modal role="dialog" aria-modal="true" aria-labelledby="paint-modal-phrase" hidden>
          <div class="paint-modal__backdrop" data-gift-close></div>

          <div class="paint-modal__window">
            <div class="paint-modal__bar">
              <span class="paint-modal__title">${escapeHtml(data.modalTitle)}</span>
              <button type="button" class="paint-modal__x" data-gift-close aria-label="Cerrar">X</button>
            </div>

            <div class="paint-modal__canvas" data-gift-stage data-step="1">
              <p class="paint-modal__phrase" id="paint-modal-phrase">
                ${escapeHtml(data.step1Text)}
              </p>

              <!-- Paso 1: espacio vacío incómodo + botón plano cutre -->
              <div class="paint-modal__step1" data-step1-ui>
                <button type="button" class="paint-btn" data-gift-advance>
                  ${escapeHtml(data.step1Cta)}
                </button>
              </div>

              <!-- Paso 2: corte instantáneo -> media naranja + círculo chueco de Paint + flecha + texto -->
              <div class="paint-modal__step2" data-step2-ui hidden>
                <div class="paint-gag-wrap">
                  <svg class="paint-gag-svg" viewBox="0 0 640 300" fill="none" role="img" aria-label="Una media naranja encerrada en un círculo rojo chueco con una flecha que dice mi media favorita">
                    <!-- Media naranja pegada tal cual -->
                    <image
                      href="${escapeHtml(data.sockSrc)}"
                      x="156"
                      y="36"
                      width="112"
                      height="218"
                      preserveAspectRatio="xMidYMid meet"
                    />

                    <!-- Círculo rojo/fucsia mega chueco hecho con mouse en Paint -->
                    <path
                      d="M 218 281 L 166 276 L 121 258 L 92 222 L 82 162 L 84 102 L 106 54 L 154 27 L 222 19 L 284 26 L 318 52 L 334 106 L 336 178 L 320 236 L 284 267 L 236 276 L 198 273"
                      stroke="#E0183C"
                      stroke-width="4.5"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />

                    <!-- Flecha cutre hecha con mouse en Paint -->
                    <path
                      d="M 416 112 L 398 114 L 378 128 L 358 149 L 347 166"
                      stroke="#E0183C"
                      stroke-width="4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />
                    <path
                      d="M 351 128 L 347 151 L 346 168 L 366 167 L 385 164"
                      stroke="#E0183C"
                      stroke-width="4"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    />

                    <!-- Texto simple sin caja ni adornos, estilo Paint -->
                    <text
                      x="424"
                      y="118"
                      fill="#2B1A20"
                      font-family="Comic Sans MS, Chalkboard SE, Arial, sans-serif"
                      font-size="18"
                    >${escapeHtml(data.step2Label)}</text>
                  </svg>

                  <p class="paint-gag-mobile-label">${escapeHtml(data.step2Label)}</p>
                </div>

                <div class="paint-modal__footer">
                  <button type="button" class="paint-btn" data-gift-replay>otra vez</button>
                  <button type="button" class="paint-btn paint-btn--pink" data-gift-close>cerrar</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </article>
    `;
  },
  mount(container) {
    const boxBtn = container.querySelector('[data-gift-btn]');
    const status = container.querySelector('[data-gift-status]');
    const modal = container.querySelector('[data-gift-modal]');
    const stageEl = container.querySelector('[data-gift-stage]');
    const step1Ui = container.querySelector('[data-step1-ui]');
    const step2Ui = container.querySelector('[data-step2-ui]');
    const advanceBtn = container.querySelector('[data-gift-advance]');
    const replayBtn = container.querySelector('[data-gift-replay]');

    let isOpen = false;
    let step = 1;

    const setStep = (nextStep) => {
      step = nextStep;
      stageEl.dataset.step = String(step);
      step1Ui.hidden = step !== 1;
      step2Ui.hidden = step !== 2;
    };

    const openModal = () => {
      if (isOpen) return;
      isOpen = true;
      boxBtn.classList.add('is-open');
      boxBtn.setAttribute('aria-expanded', 'true');
      status.textContent = 'abierto';
      setStep(1);
      modal.hidden = false;
      document.body.classList.add('is-sheet-open');
      advanceBtn?.focus();
    };

    const closeModal = () => {
      if (!isOpen) return;
      isOpen = false;
      modal.hidden = true;
      document.body.classList.remove('is-sheet-open');
      boxBtn.classList.remove('is-open');
      boxBtn.setAttribute('aria-expanded', 'false');
      status.textContent = CONFIG.page04.boxHint;
      setStep(1);
      boxBtn?.focus();
    };

    const onKeyDown = (e) => {
      if (!isOpen) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        closeModal();
      } else if ((e.key === 'Enter' || e.key === ' ') && step === 1 && document.activeElement !== advanceBtn) {
        e.preventDefault();
        setStep(2);
      }
    };

    boxBtn?.addEventListener('click', openModal);
    advanceBtn?.addEventListener('click', (e) => {
      e.stopPropagation();
      setStep(2);
    });
    stageEl?.addEventListener('click', (e) => {
      if (step === 1 && !e.target.closest('button')) setStep(2);
    });
    replayBtn?.addEventListener('click', () => setStep(1));
    modal?.querySelectorAll('[data-gift-close]').forEach((el) => el.addEventListener('click', closeModal));
    document.addEventListener('keydown', onKeyDown);

    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.classList.remove('is-sheet-open');
    };
  },
};
