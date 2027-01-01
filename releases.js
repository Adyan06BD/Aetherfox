/* ============================================================
   AETHERFOX AUTO-UPDATING RELEASES & FEEDBACK
   Syncs directly with GitHub Releases (no manual HTML edits)
============================================================ */
(() => {
  const REPO = 'Adyan06BD/Aetherfox';
  const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const RELEASES_PAGE = `https://github.com/${REPO}/releases`;
  const FEEDBACK_ENDPOINT = ''; // Optional: add your Formspree or Cloudflare Worker URL here.

  let releases = [];
  let showAll = false;

  const modal = document.getElementById('downloadModal');
  const relBox = document.getElementById('releaseContainer');
  const toggleBtn = document.getElementById('toggleOlderBtn');

  const fmtSize = (b) => `${(b / (1024 * 1024)).toFixed(1)} MB`;
  const fmtDate = (iso) => {
    const d = new Date(iso);
    return Number.isNaN(d.getTime())
      ? ''
      : d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
  };

  const apkMeta = (name) => {
    const s = (name || '').toLowerCase();
    if (s.includes('arm64')) return { label: 'Modern Phones', p: 1 };
    if (s.includes('armeabi') || s.includes('v7a')) return { label: 'Older Phones', p: 2 };
    if (s.includes('x86')) return { label: 'PC / Emulator', p: 3 };
    return { label: 'APK', p: 4 };
  };

  const plainNote = (body, pre) => {
    if (!body || !body.trim()) {
      return pre
        ? 'Preview release with the latest updates. Some edges may still be rough.'
        : 'Stable release ready for everyday browsing.';
    }
    const txt = body
      .replace(/```[\s\S]*?```/g, '')
      .replace(/^#+\s*/gm, '')
      .replace(/[*_`~>]/g, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replace(/feature[- ]frozen/gi, 'ready for everyday use')
      .replace(/x86_64/gi, 'PC/emulator')
      .replace(/arm64-v8a|arm64/gi, 'modern phones')
      .replace(/armeabi-v7a/gi, 'older phones')
      .replace(/\s+/g, ' ')
      .trim();
    return txt.length > 165 ? txt.slice(0, 162).trim() + '…' : txt;
  };

  const renderReleases = () => {
    if (!relBox) return;
    if (!releases.length) {
      relBox.innerHTML = `
        <div class="rel-card">
          <div class="rel-tag">Official GitHub Releases</div>
          <p class="rel-note">Could not load the live list right now. Open GitHub to download directly.</p>
          <a class="apk-btn is-primary" href="${RELEASES_PAGE}" target="_blank" rel="noopener">Open Releases →</a>
        </div>`;
      if (toggleBtn) toggleBtn.style.display = 'none';
      return;
    }

    const list = showAll ? releases : releases.slice(0, 3);
    relBox.innerHTML = `<div class="rel-list">${list.map((r, idx) => {
      const tag = r.tag_name || r.name || 'Release';
      const pre = Boolean(r.prerelease || /alpha|beta|rc/i.test(tag));
      const apks = (r.assets || [])
        .filter(a => (a.name || '').toLowerCase().endsWith('.apk'))
        .map(a => ({ ...a, m: apkMeta(a.name) }))
        .sort((a, b) => a.m.p - b.m.p);

      const btns = apks.length
        ? apks.map((a, i) => `<a class="apk-btn ${i === 0 ? 'is-primary' : ''}" href="${a.browser_download_url}" rel="noopener">↓ ${a.m.label} · ${fmtSize(a.size || 0)}</a>`).join('')
        : `<a class="apk-btn is-primary" href="${r.html_url || RELEASES_PAGE}" target="_blank" rel="noopener">Open Release →</a>`;

      return `
        <article class="rel-card ${idx === 0 ? 'is-latest' : ''}">
          <div class="rel-top">
            <div class="rel-tag">${tag}</div>
            <div class="rel-badges">
              ${idx === 0 ? '<span class="badge">Latest</span>' : ''}
              <span class="badge ${pre ? 'is-alpha' : 'is-stable'}">${pre ? 'Preview' : 'Stable'}</span>
            </div>
          </div>
          ${r.published_at ? `<div class="rel-date">Released ${fmtDate(r.published_at)}</div>` : ''}
          <p class="rel-note">${plainNote(r.body, pre)}</p>
          <div class="apk-row">${btns}</div>
        </article>`;
    }).join('')}</div>`;

    if (toggleBtn) {
      toggleBtn.style.display = releases.length > 3 ? 'block' : 'none';
      toggleBtn.textContent = showAll
        ? 'Show latest 3 only'
        : `Show ${releases.length - 3} older release${releases.length - 3 === 1 ? '' : 's'}`;
    }
  };

  const loadReleases = async () => {
    try {
      const res = await fetch(RELEASES_API, { headers: { Accept: 'application/vnd.github+json' } });
      if (!res.ok) throw new Error('API error');
      const data = await res.json();
      releases = Array.isArray(data) ? data.filter(r => !r.draft) : [];

      if (releases.length) {
        const top = releases[0].tag_name || releases[0].name || 'Latest';
        document.querySelectorAll('.js-live-badge').forEach(el => { el.textContent = `Latest · ${top}`; });
        document.querySelectorAll('.js-nav-dl').forEach(el => { el.textContent = `Get ${top}`; });
        document.querySelectorAll('.js-hero-dl').forEach(el => { el.textContent = `Download ${top}`; });

        const sel = document.getElementById('fbVersion');
        if (sel) {
          sel.innerHTML = releases.slice(0, 6).map(r => {
            const v = r.tag_name || r.name || 'Release';
            return `<option value="${v}">${v}</option>`;
          }).join('');
        }
      }
    } catch {
      document.querySelectorAll('.js-live-badge').forEach(el => { el.textContent = 'Official GitHub Releases'; });
    }
    renderReleases();
  };

  loadReleases();

  if (toggleBtn) toggleBtn.addEventListener('click', () => { showAll = !showAll; renderReleases(); });

  const openModal = () => {
    if (!modal) return;
    modal.classList.add('is-open');
    document.body.classList.add('modal-open');
  };
  const closeModal = () => {
    if (!modal) return;
    modal.classList.remove('is-open');
    document.body.classList.remove('modal-open');
  };

  document.querySelectorAll('[data-open-download]').forEach(el => el.addEventListener('click', openModal));
  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---- Feedback Hub ---- */
  const fbForm = document.getElementById('fbForm');
  const fbToast = document.getElementById('fbToast');

  fbForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const entry = {
      name: (document.getElementById('fbName')?.value || '').trim() || 'Tester',
      version: document.getElementById('fbVersion')?.value || 'Latest',
      message: (document.getElementById('fbMessage')?.value || '').trim(),
      ts: Date.now()
    };
    if (!entry.message) return;

    try {
      const arr = JSON.parse(localStorage.getItem('af_fb_v4') || '[]');
      arr.unshift(entry);
      localStorage.setItem('af_fb_v4', JSON.stringify(arr.slice(0, 20)));
    } catch { /* ignore storage restrictions */ }

    if (FEEDBACK_ENDPOINT) {
      try {
        await fetch(FEEDBACK_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(entry)
        });
      } catch { /* keep local copy */ }
    }

    fbForm.reset();
    if (fbToast) {
      fbToast.textContent = 'Feedback saved. Thank you!';
      setTimeout(() => { fbToast.textContent = ''; }, 3200);
    }
  });

  document.getElementById('fbCopyBtn')?.addEventListener('click', async () => {
    const msg = (document.getElementById('fbMessage')?.value || '').trim();
    const ver = document.getElementById('fbVersion')?.value || 'Latest';
    try {
      await navigator.clipboard.writeText(`Aetherfox Feedback (${ver}): ${msg || '(empty)'}`);
      if (fbToast) fbToast.textContent = 'Copied to clipboard.';
    } catch {
      if (fbToast) fbToast.textContent = 'Could not copy automatically.';
    }
    setTimeout(() => { if (fbToast) fbToast.textContent = ''; }, 2800);
  });
})();
