/* =========================================================
   ICEBERG PAGE (round 1)
   - ABOVE the water = marketing (3 top points, left to right like a timeline)
   - Each top point connects to 2-3 LOWER points at different depths
     (how Hannah's background gives her a unique perspective on that work)
   - 3 BOTTOM points (not connected) open pop-up portfolios:
     Psychology, French, AI & Technology
   - "Dive" zooms the camera down into the water. Gentle moving water.
   All text is [LABELS] until Hannah sends her own words.
   Positions are % of the iceberg image (x from left, y from top).
   ========================================================= */
(() => {
  const SETTINGS = {
    diveSeconds: 1.6,      // how long a dive / move takes
    diveSound: 'dive',     // sound key in js/sound.js (placeholder until Hannah picks)
    waterline: 24.25       // % from top where the water surface is in the image
  };

  /* ---------- CONTENT (edit text here) ---------- */
  // Ideas from the Cox Marketing Academy portfolio slides: work experience, projects,
  // personal content / social media branding, certifications & achievements.
  const TOPS = [
    { id: 't1', x: 29.2, y: 13.0, name: 'Work Experience',
      text: '[TEXT: 1–2 sentences on your marketing work and its results. Options: Runway Growth Intern, SMU Style Digital Media Coordinator, Lele Sadoughi] [CERTIFICATIONS + ACHIEVEMENTS: list them here]',
      lows: [
        { x: 24.0, y: 31.0, name: '[BELOW 1A: background strength]', text: '[TEXT: how this gives you a unique perspective on your work experience]' },
        { x: 31.3, y: 39.6, name: '[BELOW 1B: background strength]', text: '[TEXT: how this gives you a unique perspective on your work experience]' },
        { x: 36.0, y: 52.0, name: '[BELOW 1C: background strength]', text: '[TEXT: how this gives you a unique perspective on your work experience]' }
      ] },
    { id: 't2', x: 48.2, y: 8.8, name: 'Marketing Projects',
      text: '[TEXT: 1–2 sentences on your strongest school or spec projects. Options: marketing research project, Uber/rideshare industry analysis, spec campaign]',
      lows: [
        { x: 43.5, y: 30.0, name: '[BELOW 2A: background strength]', text: '[TEXT: how this gives you a unique perspective on your projects]' },
        { x: 48.2, y: 49.15, name: '[BELOW 2B: background strength]', text: '[TEXT: how this gives you a unique perspective on your projects]' },
        { x: 53.5, y: 60.0, name: '[BELOW 2C: background strength]', text: '[TEXT: how this gives you a unique perspective on your projects]' }
      ] },
    { id: 't3', x: 67.9, y: 14.65, name: 'Personal Brand & Content',
      text: '[TEXT: 1–2 sentences on content you create: social media, writing, design. Options: Runway content, SMU Style content]',
      lows: [
        { x: 74.5, y: 31.0, name: '[BELOW 3A: background strength]', text: '[TEXT: how this gives you a unique perspective on your content]' },
        { x: 68.2, y: 40.6, name: '[BELOW 3B: background strength]', text: '[TEXT: how this gives you a unique perspective on your content]' }
      ] }
  ];
  // BOTTOM OF THE ICEBERG: still TBD (Hannah, 2026-12-19). Current 3 are placeholders.
  // Bottom portfolios: content lives in the <dialog> elements in iceberg.html
  const BOTTOMS = [
    { x: 39.8, y: 69.9, name: 'Psychology', dialog: 'pf-psych' },
    { x: 57.2, y: 75.7, name: 'French', dialog: 'pf-french' },
    { x: 48.5, y: 86.0, name: 'AI & Technology', dialog: 'pf-ai' }
  ];

  /* ---------- SETUP ---------- */
  const stage = document.getElementById('iceStage');
  if (!stage) return;
  const cam = document.getElementById('iceCam');
  const svg = document.getElementById('iceLines');
  const wave = document.getElementById('iceWave');
  const panel = document.getElementById('icePanel');
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const IMG_RATIO = 1400 / 2000;
  let W = 0, H = 0, baseH = 0, baseW = 0, mobile = false;

  // Build branch lines: each extra lower point branches off the image's own line
  const SVGNS = 'http://www.w3.org/2000/svg';
  const pts = [];  // every clickable point
  TOPS.forEach((t, ti) => {
    pts.push({ kind: 'top', ti, x: t.x, y: t.y, name: t.name });
    t.lows.forEach((l, li) => {
      pts.push({ kind: 'low', ti, li, x: l.x, y: l.y, name: l.name });
      // line from where it leaves the main stem (just under the water) to the point
      const stemX = t.lows.find(o => Math.abs(o.x - t.x) < 4)?.x ?? t.x;
      const branchY = SETTINGS.waterline + 3 + li * 2;
      if (Math.abs(l.x - stemX) > 0.5) {
        const line = document.createElementNS(SVGNS, 'polyline');
        line.setAttribute('points', `${stemX * 14},${branchY * 20} ${l.x * 14},${l.y * 20}`);
        line.setAttribute('class', 'ice-branch ice-branch-' + ti);
        svg.appendChild(line);
      }
    });
  });
  BOTTOMS.forEach((b, bi) => pts.push({ kind: 'bottom', bi, x: b.x, y: b.y, name: b.name }));

  pts.forEach(p => {
    const el = document.createElement('button');
    el.type = 'button';
    el.className = 'ice-dot ice-dot-' + p.kind;
    el.setAttribute('aria-label', p.name);
    el.innerHTML = `<span class="ice-dot-label">${p.name}</span>`;
    el.addEventListener('click', e => { e.stopPropagation(); select(p); });
    stage.appendChild(el);
    p.el = el;
  });

  // Marine snow: tiny drifting particles under the water
  const snow = document.getElementById('iceSnow');
  for (let i = 0; i < 28 && !reduce; i++) {
    const s = document.createElement('i');
    s.style.left = Math.random() * 100 + '%';
    s.style.top = Math.random() * 100 + '%';
    s.style.animationDelay = (-Math.random() * 18) + 's';
    s.style.animationDuration = (14 + Math.random() * 10) + 's';
    snow.appendChild(s);
  }

  /* ---------- CAMERA ---------- */
  // view = { fx, fy (focus, % of image), z (1 = whole iceberg fits the height) }
  const VIEWS = {
    surface: () => ({ fx: 48.5, fy: 16, z: mobile ? 1.35 : 1.9 }),
    whole: () => ({ fx: 49, fy: 50, z: 1 })
  };
  let view = VIEWS.surface();
  let tween = null;

  function resize() {
    W = stage.clientWidth; H = stage.clientHeight;
    mobile = W < 760;
    baseH = H; baseW = H * IMG_RATIO;
    cam.style.width = baseW + 'px';
    cam.style.height = baseH + 'px';
  }
  // where the focus point should sit on screen (leave room for the panel)
  function anchor() {
    const open = !panel.hidden;
    if (mobile) return { ax: 0.5, ay: open ? 0.3 : 0.45 };
    return { ax: open ? 0.36 : 0.5, ay: 0.5 };
  }
  function goTo(target, dur = SETTINGS.diveSeconds, bump = 0) {
    if (reduce) { view = target; tween = null; return; }
    tween = { from: { ...view }, to: target, t0: performance.now(), dur: dur * 1000, bump };
  }
  const ease = t => t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

  function applyCamera() {
    const { ax, ay } = anchor();
    const s = view.z;
    const tx = W * ax - (view.fx / 100) * baseW * s;
    const ty = H * ay - (view.fy / 100) * baseH * s;
    cam.style.transform = `translate(${tx}px, ${ty}px) scale(${s})`;
    pts.forEach(p => {
      const x = tx + (p.x / 100) * baseW * s, y = ty + (p.y / 100) * baseH * s;
      p.el.style.transform = `translate(${x}px, ${y}px)`;
      p.el.classList.toggle('label-left', x > W * 0.62);  // keep labels on screen
    });
  }

  /* ---------- GENTLE MOVING WATER (waterline wave) ---------- */
  function drawWave(time) {
    const y0 = SETTINGS.waterline * 20, n = 48;
    let d = '';
    for (let i = 0; i <= n; i++) {
      const x = i / n * 1400;
      const y = y0 + Math.sin(i * 0.55 + time * 0.0012) * 3 + Math.sin(i * 0.23 - time * 0.0007) * 2;
      d += (i ? 'L' : 'M') + x.toFixed(1) + ',' + y.toFixed(1);
    }
    wave.setAttribute('d', d);
  }

  function frame(now) {
    if (tween) {
      const k = Math.min(1, (now - tween.t0) / tween.dur), e = ease(k);
      const a = tween.from, b = tween.to;
      view = {
        fx: a.fx + (b.fx - a.fx) * e,
        fy: a.fy + (b.fy - a.fy) * e,
        // "zoom down": pull back a little mid-move, then push in
        z: a.z + (b.z - a.z) * e - tween.bump * Math.sin(Math.PI * k)
      };
      if (k >= 1) tween = null;
    }
    applyCamera();
    if (!reduce) drawWave(now);
    requestAnimationFrame(frame);
  }

  /* ---------- SELECTION + PANEL ---------- */
  const $ = id => document.getElementById(id);
  let current = null;

  function setActive() {
    stage.classList.toggle('is-exploring', !!current || view.z < 1.2 || (tween && tween.to.z < 1.2));
    pts.forEach(p => {
      const on = current && p === current;
      p.el.classList.toggle('is-active', !!on);
      // lower points (and their labels) show for the selected top point's family
      if (p.kind === 'low') p.el.classList.toggle('is-family', !!current && current.ti === p.ti && current.kind !== 'bottom');
    });
    TOPS.forEach((t, ti) => svg.querySelectorAll('.ice-branch-' + ti).forEach(l =>
      l.classList.toggle('is-on', !!current && current.ti === ti && current.kind !== 'bottom')));
  }

  function select(p) {
    if (p.kind === 'bottom') {   // open the portfolio pop-up
      current = p; setActive();
      goTo({ fx: p.x, fy: p.y, z: mobile ? 2.2 : 2.0 }, SETTINGS.diveSeconds, 0.3);
      const dlg = $(BOTTOMS[p.bi].dialog);
      setTimeout(() => dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''), reduce ? 0 : 700);
      return;
    }
    const wasTop = current && current.kind === 'top';
    const deeper = current && p.kind === 'low' && (current.kind === 'top' || current.y < p.y);
    current = p;
    fillPanel();
    panel.hidden = false;
    setActive();
    const z = p.kind === 'top' ? (mobile ? 2.4 : 2.1) : (mobile ? 2.6 : 2.3);
    goTo({ fx: p.x, fy: p.y, z }, SETTINGS.diveSeconds, deeper ? 0.45 : 0.15);
    if (deeper && window.Whoosh && localStorage.getItem('hj-sound') !== 'off') Whoosh.play(SETTINGS.diveSound);
  }

  function fillPanel() {
    const p = current, t = TOPS[p.ti];
    const isTop = p.kind === 'top';
    const item = isTop ? t : t.lows[p.li];
    $('icePanelKicker').textContent = isTop ? `Above the surface · ${p.ti + 1} of ${TOPS.length}` : `Below the surface · ${t.name}`;
    $('icePanelTitle').textContent = item.name;
    $('icePanelText').textContent = item.text;
    const row = $('icePanelBtns');
    row.innerHTML = '';
    const btn = (label, cls, fn) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'btn ' + cls; b.textContent = label;
      b.addEventListener('click', fn); row.appendChild(b);
    };
    if (isTop) {
      btn('Dive below the surface ↓', 'btn-primary', () => select(pts.find(q => q.kind === 'low' && q.ti === p.ti && q.li === 0)));
      if (p.ti > 0) btn('← Previous', 'btn-secondary', () => select(pts.find(q => q.kind === 'top' && q.ti === p.ti - 1)));
      if (p.ti < TOPS.length - 1) btn('Next →', 'btn-secondary', () => select(pts.find(q => q.kind === 'top' && q.ti === p.ti + 1)));
      else btn('Explore the depths ↓', 'btn-secondary', showWhole);
    } else {
      if (p.li < t.lows.length - 1) btn('Go deeper ↓', 'btn-primary', () => select(pts.find(q => q.kind === 'low' && q.ti === p.ti && q.li === p.li + 1)));
      btn('↑ Back to the surface', 'btn-secondary', () => select(pts.find(q => q.kind === 'top' && q.ti === p.ti)));
    }
  }

  function closePanel() {
    panel.hidden = true; current = null;
    goTo(VIEWS.surface(), 1.2); setActive();
  }
  function showWhole() {
    panel.hidden = true; current = null;
    goTo(VIEWS.whole(), SETTINGS.diveSeconds, 0); setActive();
    if (window.Whoosh && localStorage.getItem('hj-sound') !== 'off') Whoosh.play(SETTINGS.diveSound);
  }

  $('icePanelClose').addEventListener('click', closePanel);
  $('iceSurfaceBtn').addEventListener('click', closePanel);
  $('iceWholeBtn').addEventListener('click', showWhole);
  document.querySelectorAll('.pf-dialog').forEach(d => {
    d.querySelector('.pf-close').addEventListener('click', () => d.close());
    d.addEventListener('click', e => { if (e.target === d) d.close(); });  // click outside closes
  });
  addEventListener('keydown', e => {
    if (document.querySelector('.pf-dialog[open]')) return;
    if (e.key === 'Escape' && !panel.hidden) closePanel();
    if (e.key === 'ArrowRight' && (!current || current.kind === 'top')) select(pts.find(q => q.kind === 'top' && q.ti === (current ? Math.min(current.ti + 1, TOPS.length - 1) : 0)));
    if (e.key === 'ArrowLeft' && current && current.kind === 'top') select(pts.find(q => q.kind === 'top' && q.ti === Math.max(current.ti - 1, 0)));
  });
  // Phones: swipe left/right moves along the surface timeline
  let sx = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx; sx = null;
    if (Math.abs(dx) < 50 || (current && current.kind !== 'top')) return;
    const i = current ? current.ti + (dx < 0 ? 1 : -1) : 0;
    if (i >= 0 && i < TOPS.length) select(pts.find(q => q.kind === 'top' && q.ti === i));
  });

  addEventListener('resize', () => { resize(); });
  resize();
  view = VIEWS.surface();   // start view depends on screen size
  requestAnimationFrame(frame);
})();
