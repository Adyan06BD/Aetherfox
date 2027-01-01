/* ============================================================
   AETHERFOX — Motion, Spring UI & Command Palette (⌘K)
   Lenis (desktop inertia) + GSAP ScrollTrigger + View Transitions
============================================================ */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 900;
  const root = document.documentElement;

  /* ---- Light / Dark Toggle ---- */
  const setMode = (next) => {
    root.setAttribute('data-mode', next);
    localStorage.setItem('af-mode-s', next);
  };
  const saved = localStorage.getItem('af-mode-s');
  if (saved) root.setAttribute('data-mode', saved);

  const toggleMode = () => setMode(root.getAttribute('data-mode') === 'light' ? 'dark' : 'light');
  document.getElementById('modeBtn')?.addEventListener('click', toggleMode);

  /* ---- Interactive Dual-Engine Stage (Gliding pill + View Transition) ---- */
  const engineData = {
    GeckoView: {
      title: 'GeckoView handles your daily reading with stricter privacy defaults.',
      desc: 'Built on Mozilla’s independent rendering engine. When a banking portal, login form, or heavy web app expects Chrome behavior, flip that tab to Chromium WebView in one tap.',
      url: 'aetherfox.local/home',
      tag: 'ENGINE · GECKOVIEW',
      compat: 'Privacy default'
    },
    Chromium: {
      title: 'Chromium WebView keeps complex web apps and logins running smoothly.',
      desc: 'Switch any page that expects Chrome compatibility without installing a second browser—while keeping your controls and local-only browsing inside Aetherfox.',
      url: 'app.example.org/portal',
      tag: 'ENGINE · CHROMIUM',
      compat: 'Compatibility mode'
    }
  };

  const segItems = document.querySelectorAll('#engineSeg .seg-item');
  const segGlider = document.getElementById('segGlider');
  segItems.forEach((btn, idx) => btn.addEventListener('click', () => {
    const key = btn.dataset.engine;
    const d = engineData[key];
    const apply = () => {
      segItems.forEach(b => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      if (segGlider) segGlider.style.transform = `translate3d(${idx * 100}%, 0, 0)`;
      document.getElementById('stageTitle').textContent = d.title;
      document.getElementById('stageDesc').textContent = d.desc;
      document.getElementById('stageUrl').textContent = d.url;
      document.getElementById('mbEngineTag').textContent = d.tag;
      document.getElementById('mbCompat').textContent = d.compat;
    };
    if (document.startViewTransition && !prefersReduced) document.startViewTransition(apply);
    else apply();
  }));

  let shieldOn = true;
  let focusOn = false;
  document.getElementById('shieldChip')?.addEventListener('click', (e) => {
    shieldOn = !shieldOn;
    e.currentTarget.classList.toggle('is-on', shieldOn);
    document.getElementById('shieldChipLabel').textContent = `Aether Shield: ${shieldOn ? 'On' : 'Paused'}`;
    document.getElementById('mbFilter').textContent = shieldOn ? 'Active' : 'Paused';
    document.getElementById('stageShieldDot').classList.toggle('is-off', !shieldOn);
  });

  document.getElementById('focusChip')?.addEventListener('click', (e) => {
    focusOn = !focusOn;
    e.currentTarget.classList.toggle('is-on', focusOn);
    document.getElementById('focusChipLabel').textContent = `Focus Mode: ${focusOn ? 'On' : 'Off'}`;
    document.getElementById('mbFocus').textContent = focusOn ? 'Active' : 'Off';
    document.getElementById('miniBrowser').classList.toggle('is-focus', focusOn);
  });

  /* ---- Linear-Inspired Command Palette (Cmd+K / Ctrl+K) ---- */
  const cmdOverlay = document.getElementById('cmdOverlay');
  const cmdInput = document.getElementById('cmdInput');
  const openCmd = () => {
    cmdOverlay?.classList.add('is-open');
    document.body.classList.add('locked');
    setTimeout(() => cmdInput?.focus(), 60);
  };
  const closeCmd = () => {
    cmdOverlay?.classList.remove('is-open');
    document.body.classList.remove('locked');
    if (cmdInput) cmdInput.value = '';
    document.querySelectorAll('.cmd-item').forEach(i => { i.style.display = 'flex'; });
  };

  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmd);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCmd);
  cmdOverlay?.addEventListener('click', (e) => { if (e.target === cmdOverlay) closeCmd(); });

  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      if (cmdOverlay?.classList.contains('is-open')) closeCmd();
      else openCmd();
    } else if (e.key === 'Escape') {
      closeCmd();
    }
  });

  cmdInput?.addEventListener('input', () => {
    const q = cmdInput.value.toLowerCase().trim();
    document.querySelectorAll('#cmdList .cmd-item').forEach(el => {
      el.style.display = el.textContent.toLowerCase().includes(q) ? 'flex' : 'none';
    });
  });

  document.querySelectorAll('#cmdList button[data-cmd]').forEach(btn => {
    btn.addEventListener('click', () => {
      const action = btn.dataset.cmd;
      closeCmd();
      if (action === 'download') {
        document.getElementById('downloadModal')?.classList.add('is-open');
        document.body.classList.add('locked');
      } else if (action === 'theme') {
        toggleMode();
      } else {
        document.getElementById(action)?.scrollIntoView({ behavior: 'smooth' });
      }
    });
  });

  /* ---- Pointer Spotlight & Magnetic Micro-interactions (Desktop only) ---- */
  if (!isTouch && !prefersReduced) {
    document.querySelectorAll('.spot').forEach(card => {
      card.addEventListener('pointermove', (e) => {
        const r = card.getBoundingClientRect();
        card.style.setProperty('--mx', `${e.clientX - r.left}px`);
        card.style.setProperty('--my', `${e.clientY - r.top}px`);
      });
    });

    document.querySelectorAll('.magnetic').forEach(el => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - (r.left + r.width / 2)) * 0.16;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.16;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = 'translate3d(0, 0, 0)'; });
    });
  }

  /* ---- Lenis Smooth Scroll (Desktop only) + GSAP ScrollTrigger ---- */
  if (prefersReduced || typeof window.gsap === 'undefined' || typeof window.ScrollTrigger === 'undefined') return;

  const gsap = window.gsap;
  const ScrollTrigger = window.ScrollTrigger;
  gsap.registerPlugin(ScrollTrigger);

  if (!isTouch && typeof window.Lenis !== 'undefined') {
    const lenis = new window.Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });
    lenis.on('scroll', ScrollTrigger.update);
    gsap.ticker.add((time) => lenis.raf(time * 1000));
    gsap.ticker.lagSmoothing(0);
  }

  // Crisp masked hero line reveal
  gsap.from('.hero-display .mask-inner', {
    yPercent: 108,
    duration: 0.9,
    stagger: 0.09,
    ease: 'power3.out'
  });

  gsap.from('.hero-in', {
    opacity: 0,
    y: 16,
    duration: 0.75,
    stagger: 0.08,
    ease: 'power2.out',
    delay: 0.12
  });

  // Gentle scrubbed backdrop depth
  gsap.to('#bgPhoto', {
    yPercent: -5,
    ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  gsap.to('#bgMark', {
    y: 56,
    ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });

  // Calm section reveals
  gsap.utils.toArray('.reveal-node').forEach((el) => {
    gsap.from(el, {
      opacity: 0,
      y: 22,
      duration: 0.75,
      ease: 'power2.out',
      scrollTrigger: { trigger: el, start: 'top 88%', once: true }
    });
  });
})();
