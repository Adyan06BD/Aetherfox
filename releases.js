/* ============================================================
   AETHERFOX — Live GitHub Releases & Smart Feedback / Contact
   All GitHub links strictly point to Adyan06BD/Aetherfox.
============================================================ */
(() => {
  const REPO = 'Adyan06BD/Aetherfox';
  const REPO_URL = `https://github.com/${REPO}`;
  const RELEASES_API = `https://api.github.com/repos/${REPO}/releases?per_page=10`;
  const RELEASES_PAGE = `${REPO_URL}/releases`;

  // Paste your Gmail address between quotes (e.g. 'name@gmail.com')
  // to activate the direct "Send via Gmail" button and contact link.
  const CONTACT_EMAIL = '';

  const gmailBtn = document.getElementById('sendGmailBtn');
  const emailLink = document.getElementById('directEmailLink');
  const emailVal = document.getElementById('directEmailValue');
  if (CONTACT_EMAIL) {
    if (gmailBtn) gmailBtn.style.display = 'inline-flex';
    if (emailLink) {
      emailLink.style.display = 'flex';
      emailLink.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent('Aetherfox Feedback')}`;
    }
    if (emailVal) emailVal.textContent = CONTACT_EMAIL;
  }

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
        ? 'Preview build with newer changes. Some rough edges are expected.'
        : 'Stable build recommended for everyday browsing.';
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
          <a class="apk-btn is-primary" href="${RELEASES_PAGE}" target="_blank" rel="noopener">Open Releases ↗</a>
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
        : `<a class="apk-btn is-primary" href="${r.html_url || RELEASES_PAGE}" target="_blank" rel="noopener">Open Release ↗</a>`;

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
        document.querySelectorAll('.js-live-badge').forEach(el => { el.textContent = `Latest: ${top}`; });
        document.querySelectorAll('.js-nav-dl').forEach(el => { el.textContent = `Get ${top}`; });
        document.querySelectorAll('.js-hero-dl').forEach(el => { el.textContent = `Download ${top}`; });

        const sel = document.getElementById('fbVersion');
        if (sel) {
          sel.innerHTML = releases.slice(0, 8).map(r => {
            const v = r.tag_name || r.name || 'Release';
            return `<option value="${v}">${v}</option>`;
          }).join('');
        }
      }
    } catch {
      document.querySelectorAll('.js-live-badge').forEach(el => { el.textContent = 'GitHub Releases'; });
    }
    renderReleases();
  };
  loadReleases();

  toggleBtn?.addEventListener('click', () => { showAll = !showAll; renderReleases(); });

  const openModal = () => { modal?.classList.add('is-open'); document.body.classList.add('locked'); };
  const closeModal = () => { modal?.classList.remove('is-open'); document.body.classList.remove('locked'); };
  document.querySelectorAll('[data-open-download]').forEach(el => el.addEventListener('click', openModal));
  document.getElementById('closeModalBtn')?.addEventListener('click', closeModal);
  modal?.addEventListener('click', (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeModal(); });

  /* ---- Smart Feedback & Contact ---- */
  let selectedCat = 'Bug Report';
  const fbStatus = document.getElementById('fbStatus');
  const setStatus = (msg) => {
    if (!fbStatus) return;
    fbStatus.textContent = msg;
    setTimeout(() => { fbStatus.textContent = ''; }, 3600);
  };

  document.querySelectorAll('.cat-btn').forEach(chip => {
    chip.addEventListener('click', () => {
      selectedCat = chip.dataset.cat;
      document.querySelectorAll('.cat-btn').forEach(c => c.classList.toggle('is-active', c === chip));
    });
  });

  const buildReport = () => {
    const name = (document.getElementById('fbName')?.value || '').trim() || 'Anonymous';
    const ver = document.getElementById('fbVersion')?.value || 'Latest';
    const device = (document.getElementById('fbDevice')?.value || '').trim() || 'Not specified';
    const message = (document.getElementById('fbMessage')?.value || '').trim();
    return {
      title: `[${selectedCat}] ${message.slice(0, 60) || 'Aetherfox feedback'}`,
      body: `Category: ${selectedCat}\nVersion: ${ver}\nDevice: ${device}\nFrom: ${name}\n\n${message || '(no message written yet)'}`
    };
  };

  document.getElementById('sendGithubBtn')?.addEventListener('click', () => {
    const r = buildReport();
    window.open(`${REPO_URL}/issues/new?title=${encodeURIComponent(r.title)}&body=${encodeURIComponent(r.body)}`, '_blank', 'noopener');
    setStatus('Opened pre-filled GitHub Issue.');
  });

  gmailBtn?.addEventListener('click', () => {
    if (!CONTACT_EMAIL) return;
    const r = buildReport();
    window.open(`https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent(r.title)}&body=${encodeURIComponent(r.body)}`, '_blank', 'noopener');
    setStatus('Opened Gmail compose with your message.');
  });

  document.getElementById('copyReportBtn')?.addEventListener('click', async () => {
    const r = buildReport();
    try {
      await navigator.clipboard.writeText(r.body);
      setStatus('Copied formatted feedback.');
    } catch {
      setStatus('Could not copy automatically.');
    }
  });

  document.getElementById('fbForm')?.addEventListener('submit', (e) => {
    e.preventDefault();
    const r = buildReport();
    try {
      const arr = JSON.parse(localStorage.getItem('af_feedback_notes') || '[]');
      arr.unshift({ ...r, ts: Date.now() });
      localStorage.setItem('af_feedback_notes', JSON.stringify(arr.slice(0, 20)));
    } catch { /* ignore */ }
    setStatus('Saved locally on this device.');
  });
})();
