/* =========================================================
   main.js — the interactive parts. Every page loads this file.
   Each block only runs if its piece exists on the page.
   ========================================================= */

/* ---------- 1. MOBILE MENU ----------
   Tapping the menu icon opens/closes the nav links. */
const toggle = document.querySelector('.nav-toggle');
const links = document.querySelector('.nav-links');
if (toggle && links) {
  toggle.addEventListener('click', () => {
    const open = links.classList.toggle('is-open');
    toggle.setAttribute('aria-expanded', open);
    toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  });
  // Close the menu after tapping a link
  links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
    links.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }));
}

/* ---------- 2. SCROLL FADE-INS ----------
   Anything with class="reveal" fades up when it scrolls into view. */
const revealItems = document.querySelectorAll('.reveal');
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);  // only animate once
      }
    });
  }, { threshold: 0.15 });
  revealItems.forEach(el => observer.observe(el));
} else {
  revealItems.forEach(el => el.classList.add('is-visible'));  // old browsers: just show it
}

/* ---------- 3. WORK FILTERS ----------
   Buttons have data-filter="psychology" etc.
   Cards have data-tags="psychology french" (a card can have several). */
const filterButtons = document.querySelectorAll('.filter-btn[data-filter]');
const filterCards = document.querySelectorAll('[data-tags]');
filterButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterButtons.forEach(b => {
      b.classList.toggle('is-active', b === btn);
      b.setAttribute('aria-pressed', b === btn);
    });
    filterCards.forEach(card => {
      const tags = card.dataset.tags.split(' ');
      const show = filter === 'all' || tags.includes(filter);
      card.classList.toggle('is-hidden', !show);
    });
  });
});

/* ---------- 4. ABOUT ANIMATION PANELS ----------
   Clicking an area in the mind map shows its panel. Click again to close. */
const nodes = document.querySelectorAll('.mind-node');
const panels = document.querySelectorAll('.mind-panel');
function openPanel(id) {
  nodes.forEach(n => n.setAttribute('aria-expanded', n.dataset.panel === id && n.getAttribute('aria-expanded') !== 'true'));
  panels.forEach(p => { p.hidden = !(p.id === id && document.querySelector(`[data-panel="${id}"]`).getAttribute('aria-expanded') === 'true'); });
}
nodes.forEach(node => node.addEventListener('click', () => openPanel(node.dataset.panel)));
// Homepage links like about.html#psych open that panel automatically
if (nodes.length && location.hash) {
  const id = location.hash.slice(1);
  if (document.getElementById(id)?.classList.contains('mind-panel')) openPanel(id);
}

/* ---------- 5. ICEBERG PAGE (outline version) ----------
   Clicking a point opens its panel. "Go below the surface" scrolls down to the
   connected lower point and opens its panel. The final glide/dive animation
   will replace this once the design is decided. */
const icePanels = document.querySelectorAll('.ice-panel');
function openIce(id) {
  icePanels.forEach(p => { p.hidden = p.id !== id; });
  document.querySelectorAll('.ice-point[data-panel]').forEach(pt => {
    pt.classList.toggle('is-active', pt.dataset.panel === id);
    if (pt.dataset.panel === id) pt.scrollIntoView({ behavior: 'smooth', block: 'center' });
  });
}
document.querySelectorAll('.ice-point[data-panel], .ice-go').forEach(el =>
  el.addEventListener('click', () => openIce(el.dataset.panel)));
document.querySelectorAll('.ice-close').forEach(b =>
  b.addEventListener('click', () => openIce(null)));
