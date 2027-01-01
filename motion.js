/* ============================================================
   AETHERFOX — Motion, Phone Screen Switcher & Command Palette
   Smooth on Android/iOS, Windows, and macOS Safari.
============================================================ */
(() => {
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const isTouch = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 940;
  const root = document.documentElement;

  /* Light / Dark toggle */
  const setMode = (next) => {
    root.setAttribute('data-mode', next);
    localStorage.setItem('af-mode-s', next);
  };
  const saved = localStorage.getItem('af-mode-s');
  if (saved) root.setAttribute('data-mode', saved);
  const toggleMode = () => setMode(root.getAttribute('data-mode') === 'light' ? 'dark' : 'light');
  document.getElementById('modeBtn')?.addEventListener('click', toggleMode);

  /* Interactive 3-Screen Aetherfox Phone Mockup (Home / Quick Sheet / Tab Deck) */
  const phViews = [
    document.getElementById('phHome'),
    document.getElementById('phSheet'),
    document.getElementById('phTabs')
  ];
  const phSegBtns = document.querySelectorAll('#phSeg .seg-item');
  const phNavBtns = document.querySelectorAll('.ph-bottom .ph-nav-btn');
  const phGlider = document.getElementById('phGlider');

  const switchPhone = (idx) => {
    const apply = () => {
      phViews.forEach((v, i) => v?.classList.toggle('is-active', i === idx));
      phSegBtns.forEach((b, i) => {
        const active = i === idx;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });
      phNavBtns.forEach((b, i) => b.classList.toggle('is-on', i === idx));
      if (phGlider) phGlider.style.transform = `translate3d(${idx * 100}%, 0, 0)`;
    };
    if (document.startViewTransition && !prefersReduced) document.startViewTransition(apply);
    else apply();
  };

  document.querySelectorAll('[data-ph-tab]').forEach(el => {
    el.addEventListener('click', () => switchPhone(Number(el.dataset.phTab)));
  });

  /* Live Aether Shield toggle inside phone mockup */
  let shieldOn = true;
  document.getElementById('phShieldCard')?.addEventListener('click', () => {
    shieldOn = !shieldOn;
    document.getElementById('phShieldSub').textContent = shieldOn
      ? 'Active · Ads & trackers blocked'
      : 'Paused for this site';
    const pill = document.getElementById('phShieldPill');
    pill.textContent = shieldOn ? 'ON' : 'OFF';
    pill.classList.toggle('is-off', !shieldOn);
    document.getElementById('phTopShield').classList.toggle('is-off', !shieldOn);
  });

  /* Engine swap inside Quick Sheet */
  let engine = 'GeckoView';
  document.getElementById('phSwapBtn')?.addEventListener('click', (e) => {
    engine = engine === 'GeckoView' ? 'Chromium' : 'GeckoView';
    e.currentTarget.textContent = engine === 'GeckoView' ? '+ GECKO' : '+ CHROMIUM';
    document.getElementById('phEngineBadge').textContent = engine === 'GeckoView' ? 'Gecko' : 'Chromium';
    document.getElementById('phSheetEngine').textContent = `Flow Engine · ${engine}`;
  });

  /* Quick Sheet pills, bar layout, workspace pills */
  document.querySelectorAll('[data-qpill]').forEach(b => b.addEventListener('click', () => b.classList.toggle('is-on')));
  document.querySelectorAll('[data-bar]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-bar]').forEach(x => x.classList.toggle('is-on', x === b));
  }));
  document.querySelectorAll('[data-ws]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-ws]').forEach(x => x.classList.toggle('is-on', x === b));
  }));
  document.querySelectorAll('[data-tmode]').forEach(b => b.addEventListener('click', () => {
    document.querySelectorAll('[data-tmode]').forEach(x => x.classList.toggle('is-on', x === b));
  }));

  /* Command Palette (Cmd+K / Ctrl+K) */
  const cmdOverlay = document.getElementById('cmdOverlay');
  const cmdInput = document.getElementById('cmdInput');
  const openCmd = () => {
    cmdOverlay?.classList.add('is-open');
    document.body.classList.add('locked');
    setTimeout(() => cmdInput?.focus(), 50);
  };
  const closeCmd = () => {
    cmdOverlay?.classList.remove('is-open');
    document.body.classList.remove('locked');
    if (cmdInput) cmdInput.value = '';
    document.querySelectorAll('#cmdList .cmd-item').forEach(i => { i.style.display = 'flex'; });
  };
  document.getElementById('cmdOpenBtn')?.addEventListener('click', openCmd);
  document.getElementById('cmdCloseBtn')?.addEventListener('click', closeCmd);
  cmdOverlay?.addEventListener('click', (e) => { if (e.target === cmdOverlay) closeCmd(); });
  document.addEventListener('keydown', (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault();
      cmdOverlay?.classList.contains('is-open') ? closeCmd() : openCmd();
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

  /* Subtle 3D tilt on hero phone + magnetic buttons + spotlight cards (Desktop only) */
  if (!isTouch && !prefersReduced) {
    const phoneTilt = document.getElementById('phoneTilt');
    const phoneFrame = phoneTilt?.querySelector('.phone-frame');
    if (phoneTilt && phoneFrame) {
      phoneTilt.addEventListener('pointermove', (e) => {
        const r = phoneTilt.getBoundingClientRect();
        const px = (e.clientX - r.left) / r.width - 0.5;
        const py = (e.clientY - r.top) / r.height - 0.5;
        phoneFrame.style.transform = `rotateY(${(px * 9).toFixed(2)}deg) rotateX(${(-py * 7).toFixed(2)}deg)`;
      });
      phoneTilt.addEventListener('pointerleave', () => {
        phoneFrame.style.transform = 'rotateY(0deg) rotateX(0deg)';
      });
    }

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
        const x = (e.clientX - (r.left + r.width / 2)) * 0.14;
        const y = (e.clientY - (r.top + r.height / 2)) * 0.14;
        el.style.transform = `translate3d(${x.toFixed(1)}px, ${y.toFixed(1)}px, 0)`;
      });
      el.addEventListener('pointerleave', () => { el.style.transform = 'translate3d(0, 0, 0)'; });
    });
  }

  /* Lenis + GSAP ScrollTrigger */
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

  gsap.from('.hero-display .mask-inner', { yPercent: 108, duration: 0.85, stagger: 0.08, ease: 'power3.out' });
  gsap.from('.hero-in', { opacity: 0, y: 18, duration: 0.72, stagger: 0.07, ease: 'power2.out', delay: 0.1 });

  gsap.to('#bgPhoto', {
    yPercent: -5,
    ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });
  gsap.to('#bgMark', {
    y: 52,
    ease: 'none',
    scrollTrigger: { trigger: 'body', start: 'top top', end: 'bottom bottom', scrub: 0.6 }
  });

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
