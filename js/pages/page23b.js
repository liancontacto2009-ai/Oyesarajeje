import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { renderVideoPlayer, bindVideoPlayer } from '../components/videoPlayer.js?v28';
import { kawaiiDivider } from '../components/kawaii.js?v28';

export default {
  id: 19,
  title: 'Video especial x67',
  render() {
    const data = CONFIG.page23b;
    return `
      <article class="p02-layout">
        <header class="section-head section-head--center" style="margin-bottom:0.4rem;">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.35rem;">${escapeHtml(data.title)}</h1>
        </header>

        ${renderVideoPlayer({
          videoSrc: data.videoSrc,
          posterSrc: data.posterSrc,
          caption: data.caption,
          handNote: data.handNote,
          windowTitle: data.windowTitle,
        })}

        ${kawaiiDivider('divider-wings.webp', 'kawaii-divider--sm')}
      </article>
    `;
  },
  mount(container) {
    return bindVideoPlayer(container);
  },
};
