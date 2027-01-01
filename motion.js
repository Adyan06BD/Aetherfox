/* ============================================================
   AETHERFOX MOTION ENGINE
   Lenis (desktop inertia) + GSAP ScrollTrigger + View Transitions
============================================================ */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 960;

  /* ---- Welcome Curtain ---- */
  const curtain = document.getElementById('welcomeCurtain');
  const hideCurtain = () => curtain && curtain.classList.add('is-done');
  if (prefersReduced) hideCurtain();
  else setTimeout(hideCurtain, 1000);
  if (curtain) {
    curtain.addEventListener('click', hideCurtain);
    curtain.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') hideCurtain();
    });
  }

  /* ---- Theme & Mode ---- */
  const root = document.documentElement;
  const themeBtn = document.getElementById('themeBtn');
  const themePop = document.getElementById('themePop');
  if (localStorage.getItem('af-theme')) root.setAttribute('data-theme', localStorage.getItem('af-theme'));
  if (localStorage.getItem('af-mode')) root.setAttribute('data-mode', localStorage.getItem('af-mode'));

  const syncTheme = () => {
    const t = root.getAttribute('data-theme');
    const m = root.getAttribute('data-mode');
    document.querySelectorAll('[data-set-theme]').forEach(el => el.classList.toggle('is-active', el.dataset.setTheme === t));
    document.querySelectorAll('[data-set-mode]').forEach(el => el.classList.toggle('is-active', el.dataset.setMode === m));
  };
  syncTheme();

  if (themeBtn && themePop) {
    themeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const open = themePop.classList.toggle('is-open');
      themeBtn.setAttribute('aria-expanded', String(open));
    });
    document.addEventListener('click', (e) => {
      if (!themePop.contains(e.target) && e.target !== themeBtn) {
        themePop.classList.remove('is-open');
        themeBtn.setAttribute('aria-expanded', 'false');
      }
    });
    document.querySelectorAll('[data-set-theme]').forEach(el => el.addEventListener('click', () => {
      root.setAttribute('data-theme', el.dataset.setTheme);
      localStorage.setItem('af-theme', el.dataset.setTheme);
      syncTheme();
    }));
    document.querySelectorAll('[data-set-mode]').forEach(el => el.addEventListener('click', () => {
      root.setAttribute('data-mode', el.dataset.setMode);
      localStorage.setItem('af-mode', el.dataset.setMode);
      syncTheme();
    }));
  }

  /* ---- Interactive Device Tabs (Gliding Pill + View Transitions API) ---- */
  const dTabs = document.querySelectorAll('[data-dtab]');
  const glider = document.getElementById('deviceGlider');
  const dHome = document.getElementById('dViewHome');
  const dSheet = document.getElementById('dViewSheet');

  dTabs.forEach((btn, idx) => btn.addEventListener('click', () => {
    const isHome = btn.dataset.dtab === 'home';
    const apply = () => {
      dTabs.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (glider) glider.style.transform = `translate3d(${idx * 100}%, 0, 0)`;
      if (dHome) dHome.classList.toggle('is-active', isHome);
      if (dSheet) dSheet.classList.toggle('is-active', !isHome);
    };
    if (document.startViewTransition && !prefersReduced) document.startViewTransition(apply);
    else apply();
  }));

  let shieldOn = true;
  let engine = 'GeckoView';
  const syncDevice = () => {
    const tgl = document.getElementById('mockShieldToggle');
    if (tgl) tgl.classList.toggle('is-off', !shieldOn);
    const st = document.getElementById('mockShieldText');
    if (st) st.textContent = shieldOn ? 'Blocking ads & trackers' : 'Protection paused';
    const qs = document.getElementById('qsShield');
    if (qs) qs.textContent = shieldOn ? 'On' : 'Paused';
    const qe = document.getElementById('qsEngine');
    if (qe) qe.textContent = engine;
    const bar = document.getElementById('mockBarStatus');
    if (bar) bar.textContent = `${engine} · ${shieldOn ? 'Shield On' : 'Shield Off'}`;
  };
  document.getElementById('mockShieldToggle')?.addEventListener('click', () => { shieldOn = !shieldOn; syncDevice(); });
  document.getElementById('qsSwitchBtn')?.addEventListener('click', () => { engine = engine === 'GeckoView' ? 'Chromium' : 'GeckoView'; syncDevice(); });

  /* ---- Architecture Switchboard ---- */
  const layers = [
    ['Zen UI & Quick Sheet', 'Bottom-first controls keep search, tabs, Aether Shield, and engine switching within effortless reach of one thumb.'],
    ['Aether Shield', 'On-device ad and tracker filtering cuts clutter and keeps pages faster without sending URLs to third-party servers.'],
    ['GeckoView Engine', 'Mozilla-powered independent rendering built for crisp reading and strong privacy defaults.'],
    ['Chromium WebView', 'One-tap compatibility engine for web apps or banking portals that expect Chromium behavior.'],
    ['Local-Only Storage', 'Bookmarks, history, and preferences stay strictly on your Android device with zero telemetry.']
  ];
  const lRows = document.querySelectorAll('.layer-row');
  const lBars = document.querySelectorAll('.s-bar');
  const selectLayer = (i) => {
    const apply = () => {
      lRows.forEach((r, idx) => r.classList.toggle('is-active', idx === i));
      lBars.forEach((b, idx) => {
        b.classList.toggle('is-active', idx === i);
        b.classList.toggle('is-dim', idx !== i);
      });
      const t = document.getElementById('ldTitle');
      const d = document.getElementById('ldDesc');
      if (t) t.textContent = layers[i][0];
      if (d) d.textContent = layers[i][1];
    };
    apply();
  };
  lRows.forEach((r, i) => r.addEventListener('click', () => selectLayer(i)));
  lBars.forEach((b, i) => b.addEventListener('click', () => selectLayer(i)));

  /* ---- FAQ Accordion ---- */
  document.querySelectorAll('.faq-q').forEach(btn => {
    btn.addEventListener('click', () => btn.parentElement.classList.toggle('is-open'));
  });

  /* ---- Desktop Spotlight Cards & Magnetic Buttons ---- */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll('.spotlight').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.18;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.18;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transform = 'translate3d(0, 0, 0)';
      });
    });
  }

  /* ---- Scroll Progress Rail + Nav Spy ---- */
  const scrollFill = document.getElementById('scrollFill');
  const spyLinks = Array.from(document.querySelectorAll('[data-spy]'));
  const spySecs = spyLinks.map(l => document.getElementById(l.dataset.spy)).filter(Boolean);

  const updateScrollUI = () => {
    const y = window.scrollY;
    const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
    const p = Math.min(1, Math.max(0, y / max));
    if (scrollFill) scrollFill.style.transform = `scaleX(${p.toFixed(4)})`;

    let active = '';
    const mid = window.innerHeight * 0.35;
    spySecs.forEach(sec => {
      const r = sec.getBoundingClientRect();
      if (r.top <= mid && r.bottom >= 80) active = sec.id;
    });
    spyLinks.forEach(l => l.classList.toggle('is-active', l.dataset.spy === active));
  };
  window.addEventListener('scroll', updateScrollUI, { passive: true });
  updateScrollUI();

  /* ---- Lenis Smooth Scroll (Desktop only) + GSAP ScrollTrigger ---- */
  if (prefersReduced) return;

  if (typeof window.gsap !== 'undefined' && typeof window.ScrollTrigger !== 'undefined') {
    const gsap = window.gsap;
    const ScrollTrigger = window.ScrollTrigger;
    gsap.registerPlugin(ScrollTrigger);

    // Sync Lenis on desktop/Mac while leaving phones with native touch scroll
    if (!isTouch && typeof window.Lenis !== 'undefined') {
      const lenis = new window.Lenis({
        duration: 1.05,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        touchMultiplier: 1.2
      });
      lenis.on('scroll', ScrollTrigger.update);
      gsap.ticker.add((time) => lenis.raf(time * 1000));
      gsap.ticker.lagSmoothing(0);
    }

    // Masked Hero Headline Reveal
    gsap.from('.hero h1 .line > span', {
      yPercent: 108,
      duration: 0.9,
      stagger: 0.08,
      ease: 'power3.out',
      delay: 0.55
    });

    gsap.from('.hero-anim', {
      opacity: 0,
      y: 20,
      duration: 0.75,
      stagger: 0.07,
      ease: 'power3.out',
      delay: 0.5
    });

    // Scrubbed Background & Logo Imprint Depth Parallax
    gsap.to('#bgArt', {
      yPercent: -6,
      ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
    });

    gsap.to('#bgLogo', {
      y: 64,
      scale: 1.1,
      ease: 'none',
      scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
    });

    gsap.to('#heroDevice', {
      y: 36,
      ease: 'none',
      scrollTrigger: { trigger: '#hero', start: 'top top', end: 'bottom top', scrub: 0.5 }
    });

    // Scrubbed Section Reveals
    gsap.utils.toArray('.scrub-reveal').forEach((el) => {
      gsap.from(el, {
        opacity: 0,
        y: 32,
        duration: 0.8,
        ease: 'power3.out',
        scrollTrigger: { trigger: el, start: 'top 86%', toggleActions: 'play none none reverse' }
      });
    });

    // Staggered Feature Cards
    gsap.from('.scrub-card', {
      opacity: 0,
      y: 28,
      duration: 0.7,
      stagger: 0.08,
      ease: 'power3.out',
      scrollTrigger: { trigger: '.feat-grid', start: 'top 84%', toggleActions: 'play none none reverse' }
    });
  }
})();
