import { CONFIG } from '../config.js?v28';
import { escapeHtml } from '../components/media.js?v28';
import { kawaiiDivider } from '../components/kawaii.js?v28';

function normalizeSpotifyUrl(url = '') {
  const m = String(url).match(/open\.spotify\.com\/(?:intl-[a-z-]+\/)?track\/([A-Za-z0-9]+)/);
  return m ? `https://open.spotify.com/track/${m[1]}` : '';
}

export default {
  id: 16,
  title: 'Nuestra playlist',
  render() {
    const data = CONFIG.page16;
    const first = data.tracks[0] || {};
    const fallbackCover = data.defaultCover || './assets/kawaii/anime-banner.webp';

    const tracksHtml = data.tracks
      .map((t, i) => {
        const num = String(i + 1).padStart(2, '0');
        const thumbSrc = t.cover || fallbackCover;
        return `
          <li class="p16-track ${i === 0 ? 'is-selected' : ''}" data-track-idx="${i}" tabindex="0" role="button" aria-label="Seleccionar ${escapeHtml(t.title)}">
            <span class="pixel-badge p16-track__num">${num}</span>
            <img
              class="p16-track__thumb"
              src="${escapeHtml(thumbSrc)}"
              alt="Portada de ${escapeHtml(t.title)}"
              loading="lazy"
              decoding="async"
              data-track-thumb="${i}"
            />
            <div class="p16-track__info">
              <p class="p16-track__title">${escapeHtml(t.title)}</p>
              <p class="p16-track__artist">${escapeHtml(t.artist)}</p>
              ${t.note ? `<p class="p16-track__note">${escapeHtml(t.note)}</p>` : ''}
            </div>
            <a
              class="p16-track__link"
              href="${escapeHtml(t.url)}"
              target="_blank"
              rel="noopener noreferrer"
              data-track-open
            >
              ${escapeHtml(t.platform || 'Spotify')} ↗
            </a>
          </li>
        `;
      })
      .join('');

    return `
      <article>
        <header class="section-head">
          ${data.kicker ? `<span class="kawaii-kicker">${escapeHtml(data.kicker)}</span>` : ''}
          <h1 class="page-title" style="margin-top:0.3rem;">${escapeHtml(data.title)}</h1>
          ${data.subtitle ? `<p class="section-head__desc">${escapeHtml(data.subtitle)}</p>` : ''}
        </header>

        <div class="p16-layout">
          <aside class="mini-win p16-player-card is-active" data-player-card>
            <div class="mini-win__bar">
              <span>♪ ${escapeHtml(data.cassetteLabel)}</span>
              <span class="p16-spin-heart" aria-hidden="true">♪</span>
            </div>
            <div class="mini-win__body p16-player-body">
              <div class="p16-cover-wrap">
                <img
                  class="p16-cover-img"
                  src="${escapeHtml(first.cover || fallbackCover)}"
                  alt="Portada de ${escapeHtml(first.title || 'Nuestra playlist')}"
                  loading="lazy"
                  decoding="async"
                  data-player-cover
                />
              </div>

              <p class="p16-now-title" data-now-title>${escapeHtml(first.title || '')}</p>
              <p class="p16-now-artist" data-now-artist>${escapeHtml(first.artist || '')}</p>

              <!-- Reproductor opcional: solo aparece si agregas audioSrc en js/config.js -->
              <audio
                class="p16-audio"
                controls
                preload="none"
                data-playlist-audio
                hidden
              ></audio>

              ${kawaiiDivider('divider-ribbon.webp', 'kawaii-divider--sm')}

              <a
                class="btn btn--primary p16-spotify-btn"
                href="${escapeHtml(first.url || '#')}"
                target="_blank"
                rel="noopener noreferrer"
                data-player-link
              >
                Abrir en Spotify ↗
              </a>
            </div>
          </aside>

          <ol class="p16-tracklist">${tracksHtml}</ol>
        </div>
      </article>
    `;
  },
  mount(container) {
    const data = CONFIG.page16;
    const tracks = data.tracks || [];
    const fallbackCover = data.defaultCover || './assets/kawaii/anime-banner.webp';

    const card = container.querySelector('[data-player-card]');
    const coverEl = container.querySelector('[data-player-cover]');
    const titleEl = container.querySelector('[data-now-title]');
    const artistEl = container.querySelector('[data-now-artist]');
    const linkEl = container.querySelector('[data-player-link]');
    const audioEl = container.querySelector('[data-playlist-audio]');
    const rows = [...container.querySelectorAll('[data-track-idx]')];

    let alive = true;
    let selectedIdx = 0;
    const resolvedCovers = tracks.map((t) => t.cover || fallbackCover);

    const safeImgFallback = (img) => {
      img.addEventListener('error', () => {
        if (img.dataset.fallbackApplied) return;
        img.dataset.fallbackApplied = '1';
        img.src = fallbackCover;
      });
    };

    if (coverEl) safeImgFallback(coverEl);
    container.querySelectorAll('[data-track-thumb]').forEach(safeImgFallback);

    const selectTrack = (idx, autoplayAudio = false) => {
      const t = tracks[idx];
      if (!t) return;
      selectedIdx = idx;

      rows.forEach((r, i) => r.classList.toggle('is-selected', i === idx));
      card?.classList.add('is-active');

      if (coverEl) {
        delete coverEl.dataset.fallbackApplied;
        coverEl.src = resolvedCovers[idx] || fallbackCover;
        coverEl.alt = `Portada de ${t.title}`;
      }
      if (titleEl) titleEl.textContent = t.title;
      if (artistEl) artistEl.textContent = t.artist;
      if (linkEl) linkEl.href = t.url || '#';

      if (audioEl) {
        if (t.audioSrc) {
          audioEl.hidden = false;
          if (audioEl.getAttribute('src') !== t.audioSrc) {
            audioEl.src = t.audioSrc;
          }
          if (autoplayAudio) {
            audioEl.play().catch(() => {});
          }
        } else {
          try { audioEl.pause(); } catch {}
          audioEl.removeAttribute('src');
          audioEl.hidden = true;
        }
      }
    };

    rows.forEach((row) => {
      row.addEventListener('click', (e) => {
        if (e.target.closest('[data-track-open]')) return;
        selectTrack(Number(row.dataset.trackIdx), true);
      });
      row.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          selectTrack(Number(row.dataset.trackIdx), true);
        }
      });
    });

    // Sincroniza automáticamente la portada oficial exacta desde Spotify oEmbed cuando hay conexión
    tracks.forEach((t, idx) => {
      if (t.lockCover) return;
      const canonical = normalizeSpotifyUrl(t.url);
      if (!canonical) return;
      fetch(`https://open.spotify.com/oembed?url=${encodeURIComponent(canonical)}`)
        .then((res) => (res.ok ? res.json() : null))
        .then((meta) => {
          if (!alive || !meta || !meta.thumbnail_url) return;
          resolvedCovers[idx] = meta.thumbnail_url;
          const thumb = container.querySelector(`[data-track-thumb="${idx}"]`);
          if (thumb) {
            delete thumb.dataset.fallbackApplied;
            thumb.src = meta.thumbnail_url;
          }
          if (selectedIdx === idx && coverEl) {
            delete coverEl.dataset.fallbackApplied;
            coverEl.src = meta.thumbnail_url;
          }
        })
        .catch(() => {
          // Si está sin conexión o bloqueado, conserva la portada de respaldo silenciosamente
        });
    });

    selectTrack(0, false);

    return () => {
      alive = false;
      if (audioEl) {
        try { audioEl.pause(); } catch {}
      }
    };
  },
};
