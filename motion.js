/* ============================================================
   AETHERFOX — Calm Motion & UI Interactions
   No jarring bars, no laggy loops. Silky on phone & desktop.
============================================================ */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 860;
  const root = document.documentElement;

  /* Light / Dark toggle */
  const modeBtn = document.getElementById('modeToggle');
  const savedMode = localStorage.getItem('af-mode-v2');
  if (savedMode) root.setAttribute('data-mode', savedMode);
  const syncModeLabel = () => {
    const m = root.getAttribute('data-mode') === 'daylight' ? 'Dark' : 'Light';
    document.querySelectorAll('.js-mode-label').forEach(el => { el.textContent = m; });
  };
  syncModeLabel();
  modeBtn?.addEventListener('click', () => {
    const next = root.getAttribute('data-mode') === 'daylight' ? 'midnight' : 'daylight';
    root.setAttribute('data-mode', next);
    localStorage.setItem('af-mode-v2', next);
    syncModeLabel();
  });

  /* Interactive Engine Preview */
  const engineCopy = {
    GeckoView: 'Privacy-focused independent engine powered by Mozilla. Ideal for everyday reading, news, and general browsing.',
    Chromium: 'Fallback compatibility engine built for web apps, banking portals, or sign-in pages that expect Chromium.'
  };
  let shieldOn = true;
  document.querySelectorAll('#engineSeg .seg-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const eng = btn.dataset.engine;
      document.querySelectorAll('#engineSeg .seg-btn').forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      const eEl = document.getElementById('pcEngine');
      const dEl = document.getElementById('pcDesc');
      if (eEl) eEl.textContent = eng;
      if (dEl) dEl.textContent = engineCopy[eng] || '';
    });
  });

  document.getElementById('pcShieldBtn')?.addEventListener('click', (e) => {
    shieldOn = !shieldOn;
    const status = document.getElementById('pcStatus');
    if (status) {
      status.textContent = shieldOn ? 'Shield active' : 'Shield paused';
      status.classList.toggle('is-off', !shieldOn);
    }
    e.currentTarget.textContent = shieldOn ? 'Pause Aether Shield' : 'Enable Aether Shield';
  });

  /* Calm Scroll & Entrance Motion */
  if (prefersReduced) return;

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Gentle desktop inertia scrolling (native touch scroll untouched on phones)
    if (!isTouch && typeof window.Lenis !== 'undefined') {
      const lenis = new window.Lenis({
        duration: 0.95,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Subtle background depth drift
    gsap.to('#backdropImg', {
      yPercent: -4,
      ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
    });
    gsap.to('#backdropLogo', {
      y: 48,
      ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
    });

    // Quiet staggered section entrances
    gsap.utils.toArray('.reveal-up').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 18,
        duration: 0.65,
        ease: 'power2.out',
        scrollTrigger: { trigger: el, start: 'top 90%', once: true }
      });
    });
  }
})();
