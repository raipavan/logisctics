function initHeroVideo() {
  const video = document.getElementById('hero-video') as HTMLVideoElement | null;
  if (!video) return;

  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPhone = window.innerWidth < 640;

  if (isReduced || isPhone) {
    video.pause();
    video.removeAttribute('autoplay');
  }
}

async function initOperationsVideo() {
  const frame = document.getElementById('ops-video-frame');
  const video = frame?.querySelector('video');
  if (!frame || !video) return;

  const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isPhone = window.innerWidth < 640;

  if (isReduced || isPhone) {
    video.pause();
    video.removeAttribute('autoplay');
    return;
  }

  try {
    const uiModuleUrl = '/assets/ui/ui.js';
    const mod = await import(/* @vite-ignore */ uiModuleUrl);
    if (typeof mod.pausable === 'function') {
      mod.pausable(frame, {
        pause: () => {
          video.pause();
        },
        resume: () => {
          void video.play().catch(() => {});
        },
      });
    }
  } catch {
    // Progressive enhancement only; video continues muted inline
  }
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void initHeroVideo(), { once: true });
} else {
  void initHeroVideo();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', () => void initOperationsVideo(), { once: true });
} else {
  void initOperationsVideo();
}
