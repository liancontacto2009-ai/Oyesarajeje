export function initBgm({
  src = './assets/audio/bgm.mp3',
  startVolume = 0.015,
  targetVolume = 0.24,
  fadeDurationMs = 7000,
} = {}) {
  const btn = document.getElementById('btn-bgm');
  if (!btn) return { onPageChange() {} };

  const audio = new Audio(src);
  audio.loop = true;
  audio.preload = 'auto';
  audio.volume = startVolume;

  let userMuted = false;
  let hasStarted = false;
  let pausedByMedia = false;
  let fadeRaf = null;

  const stopFade = () => {
    if (fadeRaf !== null) {
      cancelAnimationFrame(fadeRaf);
      fadeRaf = null;
    }
  };

  const fadeVolume = (from, to, durationMs) => {
    stopFade();
    const startTime = performance.now();
    audio.volume = Math.max(0, Math.min(1, from));

    const tick = (now) => {
      const t = Math.min(1, (now - startTime) / Math.max(1, durationMs));
      // Smooth ease-in-out curve
      const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
      audio.volume = Math.max(0, Math.min(1, from + (to - from) * eased));
      if (t < 1 && !userMuted && !audio.paused) {
        fadeRaf = requestAnimationFrame(tick);
      } else {
        fadeRaf = null;
      }
    };
    fadeRaf = requestAnimationFrame(tick);
  };

  const syncButton = () => {
    const isMutedState = userMuted;
    btn.classList.toggle('is-muted', isMutedState);
    btn.setAttribute('aria-pressed', String(isMutedState));
    btn.setAttribute('aria-label', isMutedState ? 'Activar música de fondo' : 'Silenciar música de fondo');
    btn.title = isMutedState ? 'Activar música' : 'Silenciar música';
  };

  const startPlayback = (gentleDuration = fadeDurationMs) => {
    if (userMuted || pausedByMedia) return;
    audio.volume = startVolume;
    const p = audio.play();
    if (p && typeof p.then === 'function') {
      p.then(() => {
        hasStarted = true;
        fadeVolume(startVolume, targetVolume, gentleDuration);
      }).catch(() => {
        // Blocked by autoplay policy until first user gesture
      });
    } else {
      hasStarted = true;
      fadeVolume(startVolume, targetVolume, gentleDuration);
    }
  };

  // Try immediate autoplay (works on some desktop browsers)
  startPlayback(fadeDurationMs);

  // Guaranteed start on first user interaction (mobile & desktop)
  const unlockOnGesture = (e) => {
    if (e.target && e.target.closest && e.target.closest('#btn-bgm')) return;
    if (!hasStarted && !userMuted) {
      startPlayback(fadeDurationMs);
    }
    if (hasStarted) {
      window.removeEventListener('pointerdown', unlockOnGesture, true);
      window.removeEventListener('keydown', unlockOnGesture, true);
    }
  };
  window.addEventListener('pointerdown', unlockOnGesture, true);
  window.addEventListener('keydown', unlockOnGesture, true);

  // Speaker button toggle
  btn.addEventListener('click', () => {
    userMuted = !userMuted;
    syncButton();
    if (userMuted) {
      stopFade();
      try { audio.pause(); } catch {}
    } else {
      pausedByMedia = false;
      startPlayback(hasStarted ? 1400 : fadeDurationMs);
    }
  });

  // Pause BGM when any <video> or other <audio> in the page plays
  document.addEventListener(
    'play',
    (e) => {
      const el = e.target;
      if (el === audio) return;
      if (el && (el.tagName === 'VIDEO' || el.tagName === 'AUDIO')) {
        if (!audio.paused) {
          pausedByMedia = true;
          stopFade();
          try { audio.pause(); } catch {}
        }
      }
    },
    true
  );

  const resumeIfPausedByMedia = (e) => {
    const el = e.target;
    if (el === audio) return;
    if (el && (el.tagName === 'VIDEO' || el.tagName === 'AUDIO')) {
      if (pausedByMedia && !userMuted) {
        pausedByMedia = false;
        startPlayback(1800);
      }
    }
  };
  document.addEventListener('pause', resumeIfPausedByMedia, true);
  document.addEventListener('ended', resumeIfPausedByMedia, true);

  syncButton();

  return {
    onPageChange() {
      if (pausedByMedia && !userMuted) {
        pausedByMedia = false;
        startPlayback(1800);
      }
    },
  };
}
