/* =========================================================
   about.js: the About-me animation.
   Settings you might want to change are in SETTINGS below.
   ========================================================= */
(() => {
  const stage = document.getElementById('aboutStage');
  if (!stage) return;

  const SETTINGS = {
    introSeconds: 5,        // length of the first-visit intro
    introSound: 'swirl',    // which whoosh plays: soft | silk | swirl | shimmer (try them on sound-test.html)
    orbitSpeed: 0.12,       // how fast the background areas circle (radians per second)
    iconSpeed: 0.35,        // how fast the small icons float around the selected area
    ctaDelayMs: 1000,       // "See my work" appears this long after the last area is reached
    foldSeconds: 2.4        // how long the paper sculpture takes to fold
  };

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const params = new URLSearchParams(location.search);
  const INTRO_KEY = 'hj-about-intro-v1';
  const playIntro = !reduced && (params.get('intro') === '1' || !localStorage.getItem(INTRO_KEY));

  /* ---------- Read the area text from the <template> ---------- */
  const areas = [...document.getElementById('aboutAreas').content.children].map(el => ({
    name: el.dataset.name,
    line: el.dataset.line,
    icons: el.dataset.icons.split(/\s+/),
    blurb: el.innerHTML.trim()
  }));
  const N = areas.length;

  /* ---------- Elements ---------- */
  const objEls = [...stage.querySelectorAll('.about-obj')];
  const nameEl = document.getElementById('aboutName');
  const lineEl = document.getElementById('aboutLine');
  const blurbEl = document.getElementById('aboutBlurb');
  const labelEl = document.getElementById('aboutLabel');
  const ctaEl = document.getElementById('aboutCta');
  const dotsEl = document.getElementById('aboutDots');
  const soundBtn = document.getElementById('soundBtn');

  areas.forEach(() => dotsEl.appendChild(document.createElement('li')));

  // Small floating icons: one group per area
  const iconEls = areas.map((a, ai) => a.icons.map(id => {
    const wide = id === 'i-bonjour' || id === 'i-hello';
    const d = document.createElement('div');
    d.className = 'about-icon' + (wide ? ' is-wide' : '');
    d.innerHTML = `<svg viewBox="0 0 ${wide ? 60 : 40} 40" aria-hidden="true"><use href="#${id}"/></svg>`;
    stage.appendChild(d);
    return d;
  }));

  /* ---------- Animated state (each thing eases toward a target) ---------- */
  const mk = () => ({ x: 0, y: 0, s: 0.1, o: 0, r: 0 });
  const objs = objEls.map(mk);
  const icons = iconEls.map(g => g.map(mk));
  let sel = 0, ringRot = 0, ringVel = 0, t = 0, last = performance.now();
  let introStart = playIntro ? 0 : -1;  // -1 = no intro
  let reachedLast = false, foldStart = -10;
  let W = 0, H = 0, B = 0;

  function measure() {
    const r = stage.getBoundingClientRect();
    W = r.width; H = r.height;
    B = Math.min(W * 0.46, H * 0.38);          // size of the selected object
    objEls.forEach(el => { el.style.width = el.style.height = B + 'px'; });
    const I = B * 0.2;
    iconEls.flat().forEach(el => {
      el.style.height = I + 'px';
      el.style.width = (el.classList.contains('is-wide') ? I * 1.5 : I) + 'px';
    });
  }
  measure();
  window.addEventListener('resize', measure);

  const center = () => ({ x: W / 2, y: H * 0.42 });
  const ease = x => (x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2);

  /* ---------- Targets for normal (looping) mode ---------- */
  function objTarget(i) {
    const c = center();
    if (i === sel) return { x: c.x, y: c.y, s: 1, o: 1, r: 0 };
    const others = [...Array(N).keys()].filter(k => k !== sel);
    const slot = others.indexOf(i);
    const ang = ringRot + slot * (Math.PI * 2 / others.length) - Math.PI / 4;
    // orbit is flatter at the bottom so it never covers the label
    const rx = Math.min(W * 0.4, B * 1.35), ry = Math.min(H * 0.36, B * 0.95);
    return { x: c.x + Math.cos(ang) * rx, y: c.y + Math.sin(ang) * ry * (Math.sin(ang) > 0 ? 0.6 : 1), s: 0.34, o: 0.5, r: 0 };
  }
  function iconTarget(ai, k) {
    if (ai !== sel) {
      const p = objs[ai];
      return { x: p.x, y: p.y, s: 0.2, o: 0, r: 0 };
    }
    const c = center(), n = icons[ai].length;
    const tt = reduced ? 0 : t;
    const a = tt * SETTINGS.iconSpeed + k * (Math.PI * 2 / n);
    const rad = B * 0.74 + Math.sin(tt * 1.3 + k) * B * 0.06;
    return {
      x: c.x + Math.cos(a) * rad * 1.15,
      y: c.y + Math.sin(a) * rad * 0.8 + Math.sin(tt * 2.1 + k * 1.7) * B * 0.04,  // bobbing, like music notes
      s: 1, o: 1,
      r: Math.sin(tt * 1.1 + k) * 16
    };
  }

  /* ---------- Intro: everything spirals into the FIRST area's object (Business chart, per Hannah's new order) ---------- */
  const seeds = [...objs, ...icons.flat()].map((_, i) => ({ a0: i * 2.399, rf: 0.75 + (i % 5) * 0.08 }));
  function introFrame(p) {  // p = seconds since intro start
    const c = center(), all = [...objs, ...icons.flat()];
    const A = SETTINGS.introSeconds * 0.64, Bt = SETTINGS.introSeconds * 0.8;
    const e = ease(Math.min(p / A, 1));
    const Rmax = Math.max(W, H) * 0.55;
    all.forEach((st, i) => {
      const sd = seeds[i];
      const r = Rmax * sd.rf * (1 - e);
      const ang = sd.a0 + e * Math.PI * 3;
      st.x = c.x + Math.cos(ang) * r;
      st.y = c.y + Math.sin(ang) * r * 0.8;
      st.s = (i < N ? 0.34 : 0.8) * (1 - e * 0.85);
      st.o = Math.min(1, p * 2) * (1 - Math.max(0, (e - 0.8) / 0.2));
      st.r = e * 200;
    });
    // the first area's object grows out of the swirl
    const g = Math.min(Math.max((p - A * 0.55) / (Bt - A * 0.55), 0), 1);
    objs[0].x = c.x; objs[0].y = c.y;
    objs[0].s = ease(g) * (1 + Math.sin(g * Math.PI) * 0.08);
    objs[0].o = g; objs[0].r = (1 - g) * -30;
    if (p >= Bt) {
      // hand over to loop mode: the others start at the brain and swirl out
      introStart = -1;
      [...objs.slice(1), ...icons.flat()].forEach(st => { st.x = c.x; st.y = c.y; st.s = 0.1; st.o = 0; });
      ringVel = 3;
      setTimeout(() => labelEl.classList.add('is-in'), 300);
      localStorage.setItem(INTRO_KEY, '1');
    }
  }

  /* ---------- Origami: a flat sheet folds into a faceted star ---------- */
  const facetG = document.getElementById('origamiFacets');
  const K = 16, Rout = 80, Rin = 30, half = 62;
  const facets = [...Array(K)].map(() => {
    const p = document.createElementNS('http://www.w3.org/2000/svg', 'polygon');
    facetG.appendChild(p); return p;
  });
  const th = k => k * Math.PI * 2 / K - Math.PI / 2;
  const sq = k => { const a = th(k), m = half / Math.max(Math.abs(Math.cos(a)), Math.abs(Math.sin(a))); return [100 + Math.cos(a) * m, 100 + Math.sin(a) * m]; };
  const st = k => { const a = th(k), m = k % 2 ? Rin : Rout; return [100 + Math.cos(a) * m, 100 + Math.sin(a) * m]; };
  const mix = (a, b, e) => a + (b - a) * e;
  const mixColor = (c1, c2, e) => '#' + [0, 1, 2].map(i => Math.round(mix(c1[i], c2[i], e)).toString(16).padStart(2, '0')).join('');
  const CREAM = [246, 241, 234], SHADE = [196, 178, 168], SHADE_MAUVE = [190, 160, 160];
  function drawOrigami(e, rot) {
    for (let k = 0; k < K; k++) {
      const a = sq(k), b = sq((k + 1) % K), A = st(k), Bp = st((k + 1) % K);
      const p1 = [mix(a[0], A[0], e), mix(a[1], A[1], e)], p2 = [mix(b[0], Bp[0], e), mix(b[1], Bp[1], e)];
      facets[k].setAttribute('points', `100,100 ${p1[0].toFixed(1)},${p1[1].toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`);
      const side = k % 2 ? 1 : -1;
      const light = 0.5 + 0.5 * Math.cos(th(k) + side * 0.9 - rot);   // light catches facets as it turns
      const base = k % 4 === 1 ? SHADE_MAUVE : SHADE;
      facets[k].setAttribute('fill', mixColor(CREAM, base, e * (1 - light) * 0.9));
    }
    facetG.setAttribute('transform', `rotate(${(1 - e) * 45 + rot * 8} 100 100)`);
  }
  drawOrigami(1, 0);

  /* ---------- Label + navigation ---------- */
  function showLabel() {
    const a = areas[sel];
    labelEl.classList.add('is-changing');
    setTimeout(() => {
      nameEl.innerHTML = a.name;
      lineEl.textContent = a.line + '…';
      blurbEl.innerHTML = a.blurb;
      blurbEl.hidden = true;
      lineEl.setAttribute('aria-expanded', 'false');
      labelEl.classList.remove('is-changing');
    }, reduced ? 0 : 220);
    [...dotsEl.children].forEach((d, i) => d.classList.toggle('is-active', i === sel));
    document.getElementById('aboutPrev').disabled = sel === 0;
    document.getElementById('aboutNext').disabled = sel === N - 1;
  }
  function go(dir) {
    if (introStart >= 0) return;            // wait for the intro to finish
    const n = Math.min(Math.max(sel + dir, 0), N - 1);
    if (n === sel) return;
    sel = n;
    ringVel += dir * 1.4;                    // a little swirl on every move
    if (sel === N - 1) foldStart = t;        // fold the paper sculpture
    showLabel();
    if (sel === N - 1 && !reachedLast) {
      reachedLast = true;
      setTimeout(() => { ctaEl.hidden = false; requestAnimationFrame(() => ctaEl.classList.add('is-in')); }, SETTINGS.ctaDelayMs);
    }
  }
  showLabel();
  if (!playIntro) labelEl.classList.add('is-in');

  lineEl.addEventListener('click', e => {
    e.stopPropagation();
    const open = blurbEl.hidden;
    blurbEl.hidden = !open;
    lineEl.setAttribute('aria-expanded', open);
  });
  document.getElementById('aboutPrev').addEventListener('click', e => { e.stopPropagation(); go(-1); });
  document.getElementById('aboutNext').addEventListener('click', e => { e.stopPropagation(); go(1); });

  // Click anywhere: right half = next, left half = back
  stage.addEventListener('click', e => {
    if (e.target.closest('button, a, .about-blurb')) return;
    const r = stage.getBoundingClientRect();
    go(e.clientX - r.left > r.width / 2 ? 1 : -1);
  });
  stage.addEventListener('mousemove', e => {
    const r = stage.getBoundingClientRect();
    stage.classList.toggle('hover-right', e.clientX - r.left > r.width / 2);
  });
  // Swipe on phones
  let sx = null, sy = null;
  stage.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
  stage.addEventListener('touchend', e => {
    if (sx === null) return;
    const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) { go(dx < 0 ? 1 : -1); e.preventDefault(); }
    sx = null;
  });
  // Keyboard
  document.addEventListener('keydown', e => {
    if (e.key === 'ArrowRight') go(1);
    if (e.key === 'ArrowLeft') go(-1);
  });

  /* ---------- Sound ---------- */
  let soundOn = localStorage.getItem('hj-sound') !== 'off';
  function paintSound(blocked) {
    soundBtn.textContent = blocked ? 'Sound: tap to enable' : `Sound: ${soundOn ? 'on' : 'off'}`;
    soundBtn.setAttribute('aria-pressed', soundOn);
  }
  paintSound(false);
  soundBtn.addEventListener('click', e => {
    e.stopPropagation();
    const ctx = Whoosh.getCtx();
    if (soundOn && ctx && ctx.state !== 'running') { ctx.resume(); Whoosh.play(SETTINGS.introSound); paintSound(false); return; }
    soundOn = !soundOn;
    localStorage.setItem('hj-sound', soundOn ? 'on' : 'off');
    paintSound(false);
    if (soundOn) Whoosh.play(SETTINGS.introSound);
  });
  if (playIntro && soundOn) {
    Whoosh.play(SETTINGS.introSound);
    // Browsers may block sound until the visitor clicks on this page
    setTimeout(() => paintSound(Whoosh.isBlocked()), 150);
  }

  /* ---------- Main loop ---------- */
  function apply(el, s, z) {
    el.style.transform = `translate(${s.x}px, ${s.y}px) translate(-50%, -50%) rotate(${s.r}deg) scale(${s.s})`;
    el.style.opacity = s.o;
    if (z !== undefined) el.style.zIndex = z;
  }
  function frame(now) {
    const dt = Math.min((now - last) / 1000, 0.05);
    last = now; t += dt;

    if (introStart >= 0) {
      introFrame(t - introStart);
    } else {
      if (!reduced) { ringRot += (SETTINGS.orbitSpeed + ringVel) * dt; ringVel *= Math.pow(0.25, dt); }
      const k = reduced ? 1 : 1 - Math.exp(-dt * 4);
      objs.forEach((s, i) => {
        const g = objTarget(i);
        ['x', 'y', 's', 'o', 'r'].forEach(p => { s[p] += (g[p] - s[p]) * k; });
      });
      icons.forEach((grp, ai) => grp.forEach((s, j) => {
        const g = iconTarget(ai, j);
        const kk = ai === sel ? k * 0.8 : k * 1.5;
        ['x', 'y', 's', 'o', 'r'].forEach(p => { s[p] += (g[p] - s[p]) * kk; });
      }));
    }
    objs.forEach((s, i) => apply(objEls[i], s, i === sel ? 5 : 2));
    icons.forEach((grp, ai) => grp.forEach((s, j) => apply(iconEls[ai][j], s, ai === sel ? 6 : 1)));

    // origami fold + slow turn
    const fe = reduced ? 1 : ease(Math.min(Math.max((t - foldStart) / SETTINGS.foldSeconds, 0), 1));
    drawOrigami(sel === N - 1 ? fe : 1, reduced ? 0 : t * 0.5);

    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
