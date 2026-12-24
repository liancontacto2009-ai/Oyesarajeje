import { escapeHtml } from './media.js?v28';

export function renderVideoPlayer({
  videoSrc,
  posterSrc = '',
  caption = '',
  handNote = '',
  windowTitle = 'video_especial.mp4',
}) {
  const safeSrc = escapeHtml(videoSrc || '');
  const posterAttr = posterSrc ? `poster="${escapeHtml(posterSrc)}"` : '';
  const hasMeta = Boolean(caption || handNote);

  return `
    <div class="mini-win mini-win--video" data-video-frame>
      <div class="mini-win__bar">
        <span>${escapeHtml(windowTitle)}</span>
        <span class="mini-win__dots" aria-hidden="true">─ □ ×</span>
      </div>
      <div class="mini-win__body">
        <div class="video-stage video-stage--vertical">
          <video
            class="video-stage__el"
            controls
            playsinline
            preload="metadata"
            ${posterAttr}
            data-diary-video
          >
            ${safeSrc ? `<source src="${safeSrc}" type="video/mp4" />` : ''}
            Tu navegador no soporta la reproducción de video HTML5.
          </video>
        </div>

        ${
          hasMeta
            ? `<div class="video-meta">
                 ${caption ? `<p style="font-size:0.86rem;color:var(--color-ink-muted);font-style:italic;">${escapeHtml(caption)}</p>` : '<span></span>'}
                 ${handNote ? `<span class="hand-note hand-note--sm">${escapeHtml(handNote)}</span>` : ''}
               </div>`
            : ''
        }
      </div>
    </div>
  `;
}

export function bindVideoPlayer(container) {
  const video = container.querySelector('[data-diary-video]');
  if (!video) return () => {};

  return () => {
    try { video.pause(); } catch {}
  };
}
