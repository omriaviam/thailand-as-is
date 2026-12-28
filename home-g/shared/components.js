/* Thailand As Is — shared interactive components (prototype).
   Plain JS, no build step. Each page loads content.js, map-data.js, then this file,
   and calls only the components it uses. Styling comes from the page's own tokens. */
window.TAI = window.TAI || {};
(function (T) {
  const C = T.content;
  const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  T.base = T.base || 'assets/img/';
  document.documentElement.classList.add('js');

  /* ---------- small helpers ---------- */
  T.esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  T.src = name => T.base + name;
  T.alt = name => (C.assets[name] || {}).alt || '';
  T.isTemp = name => !!(C.assets[name] || {}).temp;
  /* An <img> with alt from the manifest and a quiet "temporary photo" marker when needed. */
  T.img = (name, cls = '', lazy = true) =>
    `<img class="${cls}" src="${T.src(name)}" alt="${T.esc(T.alt(name))}"${lazy ? ' loading="lazy"' : ''} decoding="async">` +
    (T.isTemp(name) ? '<span class="tmp" title="תמונה זמנית ברישיון Unsplash, תוחלף בצילום של עמרי">תמונה זמנית</span>' : '');
  T.demo = item => item && item.demo ? '<span class="demo">לדוגמה</span>' : '';
  T.region = id => C.regions.find(r => r.id === id);
  T.itemsIn = id => C.items.filter(i => i.region === id);
  T.typeLabel = { guide: 'מדריך', route: 'מסלול', place: 'מקום', story: 'סיפור', essential: 'מידע חיוני' };
  T.arrow = '<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="M19 12H5m6-6-6 6 6 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* ---------- header + mobile menu ---------- */
  T.nav = function (header) {
    const btn = header.querySelector('[data-menu]');
    const set = open => { btn.setAttribute('aria-expanded', open); header.classList.toggle('open', open); document.body.classList.toggle('menu-open', open); };
    btn && btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    header.querySelectorAll('[data-panel] a').forEach(a => a.addEventListener('click', () => set(false)));
    addEventListener('keydown', e => { if (e.key === 'Escape' && header.classList.contains('open')) { set(false); btn.focus(); } });
    const onScroll = () => header.classList.toggle('scrolled', scrollY > 24);
    addEventListener('scroll', onScroll, { passive: true }); onScroll();
  };

  /* ---------- horizontal carousel: native scroll-snap + buttons + arrow keys ---------- */
  T.carousel = function (root) {
    const track = root.querySelector('[data-track]');
    const prev = root.querySelector('[data-prev]'), next = root.querySelector('[data-next]');
    const rtl = getComputedStyle(track).direction === 'rtl';
    const step = () => {
      const c = track.children[0];
      const gap = parseFloat(getComputedStyle(track).columnGap) || 16;
      return c ? c.getBoundingClientRect().width + gap : track.clientWidth * .8;
    };
    const go = d => track.scrollBy({ left: (rtl ? -1 : 1) * d * step(), behavior: reduce ? 'auto' : 'smooth' });
    next && next.addEventListener('click', () => go(1));
    prev && prev.addEventListener('click', () => go(-1));
    track.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') { e.preventDefault(); go(rtl ? 1 : -1); }
      if (e.key === 'ArrowRight') { e.preventDefault(); go(rtl ? -1 : 1); }
    });
    const update = () => {
      const max = track.scrollWidth - track.clientWidth, pos = Math.abs(track.scrollLeft);
      if (prev) prev.disabled = pos < 4;
      if (next) next.disabled = pos > max - 4;
    };
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update); update();
  };

  /* ---------- before/after comparison: pointer drag + keyboard range ---------- */
  /* o.follow: the divider also travels across the photo while the section scrolls
     past, until the visitor drags it or uses the keyboard. */
  T.compare = function (root, o = {}) {
    const top = root.querySelector('[data-top]'), handle = root.querySelector('[data-handle]');
    const range = root.querySelector('input[type=range]');
    const set = v => {
      v = Math.max(0, Math.min(100, v));
      top.style.clipPath = `inset(0 ${100 - v}% 0 0)`;
      handle.style.left = v + '%';
      range.value = v;
    };
    const fromX = x => { const r = root.getBoundingClientRect(); return (x - r.left) / r.width * 100; };
    let drag = false, user = false;
    root.addEventListener('pointerdown', e => { user = true; if (e.target === range) return; drag = true; root.setPointerCapture(e.pointerId); set(fromX(e.clientX)); });
    root.addEventListener('pointermove', e => drag && set(fromX(e.clientX)));
    ['pointerup', 'pointercancel'].forEach(t => root.addEventListener(t, () => drag = false));
    range.addEventListener('input', () => { user = true; set(+range.value); });
    set(+range.value || 50);
    if (o.follow && !reduce) {
      let ticking = false;
      const tick = () => {
        ticking = false;
        if (user) return;
        const r = root.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, (innerHeight - r.top) / (innerHeight + r.height)));
        set(88 - p * 76);
      };
      addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
      tick();
    }
  };
  /* Markup for the comparison block, from content.compare */
  T.compareHTML = (c = C.compare) => `
    <div class="cmp" data-compare>
      <img src="${T.src(c.after.img)}" alt="${T.esc(c.after.label + ': ' + T.alt(c.after.img))}" loading="lazy" draggable="false">
      <div class="cmp-top" data-top><img src="${T.src(c.before.img)}" alt="${T.esc(c.before.label + ': ' + T.alt(c.before.img))}" loading="lazy" draggable="false"></div>
      <span class="cmp-lab cmp-a">${T.esc(c.before.label)}</span><span class="cmp-lab cmp-b">${T.esc(c.after.label)}</span>
      <span class="cmp-handle" data-handle aria-hidden="true"><i></i></span>
      <input type="range" min="0" max="100" value="50" dir="ltr" aria-label="השוואה: גררו כדי לראות ${T.esc(c.before.label)} מול ${T.esc(c.after.label)}">
      ${T.isTemp(c.before.img) ? '<span class="tmp">תמונות זמניות</span>' : ''}
    </div>`;

  /* ---------- Thailand region map ----------
     o.panel   element for the preview card
     o.chips   element for the region list (keyboard/touch alternative)
     o.fill    'photo' fills the active region with its photo (Lithuania-style)
     o.render  (region, items) => html for the preview
     Mouse hover previews; tap/click/Enter selects. Touch never navigates on first tap. */
  T.map = function (root, o = {}) {
    const M = T.mapData, regs = C.regions;
    const photo = o.fill === 'photo';
    const islands = { gulf: [[135, 564, 5], [136.5, 552.6, 3.6], [127, 534, 2.4]], east: [[252.5, 433.6, 3.2]] };
    const pins = C.items.filter(i => i.pin && M.pins[i.pin]);
    root.innerHTML = `
      <svg class="map-svg" viewBox="${M.viewBox}" role="group" aria-label="מפת תאילנד: בחרו אזור">
        ${photo ? `<defs>${regs.map(r => `<pattern id="pf-${r.id}" patternContentUnits="objectBoundingBox" width="1" height="1"><image href="${T.src(r.img)}" width="1" height="1" preserveAspectRatio="xMidYMid slice"/></pattern>`).join('')}</defs>` : ''}
        ${regs.map(r => `
          <g class="rg" data-r="${r.id}" tabindex="0" role="button" aria-pressed="false" aria-label="${T.esc(r.name)}, ${T.itemsIn(r.id).length} פריטים">
            <path class="rg-base" d="${M.regions[r.id]}"/>
            ${(islands[r.id] || []).map(([x, y, s]) => `<circle class="rg-base" cx="${x}" cy="${y}" r="${s}"/>`).join('')}
            ${photo ? `<path class="rg-photo" d="${M.regions[r.id]}" fill="url(#pf-${r.id})"/>` : ''}
          </g>`).join('')}
        <g class="pins" aria-hidden="true">
          ${pins.map(i => { const [x, y] = M.pins[i.pin]; return `<g class="pin ${i.demo ? 'is-demo' : 'is-live'}" data-r="${i.region}" transform="translate(${x} ${y})"><circle r="${i.demo ? 4 : 7}"/>${i.demo ? '' : '<circle class="pulse" r="12"/>'}</g>`; }).join('')}
        </g>
      </svg>`;
    const svg = root.querySelector('svg');
    const groups = [...svg.querySelectorAll('.rg')];
    let current = o.initial || 'central';
    const chips = o.chips;
    if (chips) chips.innerHTML = regs.map(r => `<button type="button" class="chip" data-r="${r.id}" aria-pressed="false">${T.esc(r.name)}</button>`).join('');
    const show = (id, commit) => {
      const r = T.region(id);
      groups.forEach(g => { g.classList.toggle('on', g.dataset.r === id); if (commit) g.setAttribute('aria-pressed', g.dataset.r === id); });
      svg.querySelectorAll('.pin').forEach(p => p.classList.toggle('on', p.dataset.r === id));
      if (chips) chips.querySelectorAll('.chip').forEach(c => c.setAttribute('aria-pressed', c.dataset.r === id));
      if (o.panel) o.panel.innerHTML = (o.render || T.mapPreview)(r, T.itemsIn(id));
      root.dataset.active = id;
      o.onChange && o.onChange(r);
    };
    const select = id => { current = id; show(id, true); };
    groups.forEach(g => {
      g.addEventListener('pointerenter', e => { if (e.pointerType === 'mouse') show(g.dataset.r, false); });
      g.addEventListener('click', () => select(g.dataset.r));
      g.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); select(g.dataset.r); } });
    });
    svg.addEventListener('pointerleave', e => { if (e.pointerType === 'mouse') show(current, false); });
    if (chips) chips.addEventListener('click', e => { const b = e.target.closest('.chip'); if (b) select(b.dataset.r); });
    select(current);
    return { select, refresh: () => show(current, true), get current() { return current; } };
  };
  /* Default preview card; pages can pass their own render. */
  T.mapPreview = (r, items) => {
    const live = items.filter(i => !i.demo);
    return `
      <figure class="mp-img">${T.img(r.img, '', false)}</figure>
      <div class="mp-body">
        <p class="mp-en" lang="en">${T.esc(r.en)}</p>
        <h3 class="mp-name">${T.esc(r.name)}</h3>
        <p class="mp-line">${T.esc(r.line)}</p>
        ${items.length ? `<ul class="mp-list">${items.map(i => `<li><a href="${i.href || '#guides'}"${i.href ? ' target="_blank" rel="noopener"' : ''}><span>${T.esc(i.title)}</span>${T.demo(i)}${T.arrow}</a></li>`).join('')}</ul>`
        : '<p class="mp-empty">עוד אין כאן תוכן. האזור יופיע במפה כשיתפרסם בו מדריך.</p>'}
        ${live.length ? '' : '<p class="mp-note">באזור הזה יש כרגע רק תוכן לדוגמה.</p>'}
      </div>`;
  };

  /* ---------- list + large preview (side-by-side browsing) ---------- */
  T.listPreview = function (root) {
    const main = root.querySelector('[data-main]');
    const rows = [...root.querySelectorAll('[data-img]')];
    const show = row => {
      rows.forEach(r => r.classList.toggle('on', r === row));
      if (main.dataset.cur === row.dataset.img) return;
      main.dataset.cur = row.dataset.img;
      main.classList.remove('in'); void main.offsetWidth;
      main.innerHTML = T.img(row.dataset.img, '', false) + (row.dataset.cap ? `<figcaption>${T.esc(row.dataset.cap)}</figcaption>` : '');
      main.classList.add('in');
    };
    rows.forEach(r => { r.addEventListener('pointerenter', e => e.pointerType === 'mouse' && show(r)); r.addEventListener('focusin', () => show(r)); });
    rows[0] && show(rows[0]);
  };

  /* ---------- scroll-driven horizontal sequence ----------
     The section is as tall as the extra width of the track, so every pixel of
     vertical scroll (wheel, trackpad or touch) moves the photos one pixel sideways.
     No clicks, no hijacking: the page scrolls normally. Reduced motion gets a native scroller. */
  T.reel = function (sec) {
    const track = sec.querySelector('[data-reel-track]'), bar = sec.querySelector('[data-reel-bar]');
    const rtl = getComputedStyle(track).direction === 'rtl';
    if (reduce) { sec.classList.add('static'); return; }
    let max = 0, ticking = false;
    const measure = () => { max = Math.max(0, track.scrollWidth - track.clientWidth); sec.style.height = (innerHeight + max) + 'px'; };
    const tick = () => {
      ticking = false;
      const p = Math.min(1, Math.max(0, -sec.getBoundingClientRect().top / Math.max(1, sec.offsetHeight - innerHeight)));
      track.style.transform = `translate3d(${(rtl ? 1 : -1) * p * max}px,0,0)`;
      if (bar) bar.style.transform = `scaleX(${p})`;
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
    addEventListener('resize', () => { measure(); tick(); });
    addEventListener('load', () => { measure(); tick(); });
    measure(); tick();
  };

  /* ---------- one gentle entrance per section ---------- */

  /* Drift: a row of photos that slides sideways while it passes through the
     viewport, driven by the normal vertical scroll. Nothing is pinned, so the
     page scroll is never held. o.always keeps it moving under reduced motion
     (the movement follows the visitor's own scrolling); o.ease smooths it. */
  T.drift = function (sec, o = {}) {
    const track = sec.querySelector('[data-drift-track]');
    if (!track) return;
    const box = track.parentElement;
    const rtl = getComputedStyle(track).direction === 'rtl';
    if (reduce && !o.always) { sec.classList.add('static'); return; }
    const ease = o.ease && !reduce ? o.ease : 1;
    let max = 0, target = 0, cur = 0, raf = 0;
    const measure = () => { max = Math.max(0, track.scrollWidth - box.clientWidth); };
    const goal = () => {
      const r = box.getBoundingClientRect();
      // 0 while the row is less than half on screen (first photo aligned with the
      // heading), 1 when its bottom leaves the top of the screen
      const start = innerHeight - r.height * .5;
      const p = Math.min(1, Math.max(0, (start - r.top) / (start + r.height)));
      target = p * max;
    };
    const paint = () => { track.style.transform = `translate3d(${(rtl ? 1 : -1) * cur}px,0,0)`; };
    const loop = () => {
      cur += (target - cur) * ease;
      if (Math.abs(target - cur) < .3) cur = target;
      paint();
      raf = cur === target ? 0 : requestAnimationFrame(loop);
    };
    const kick = () => { goal(); if (!raf) raf = requestAnimationFrame(loop); };
    addEventListener('scroll', kick, { passive: true });
    addEventListener('resize', () => { measure(); kick(); });
    addEventListener('load', () => { measure(); kick(); });
    measure(); goal(); cur = target; paint();
  };

  /* Stage: full-screen photos that replace each other as the page scrolls.
     The section is N screens tall; its sticky frame shows one photo at a time,
     and the next photo wipes in from the bottom edge. */
  T.stage = function (sec) {
    const frames = [...sec.querySelectorAll('[data-frame]')];
    const caps = [...sec.querySelectorAll('[data-cap]')];
    const count = sec.querySelector('[data-count]');
    const n = frames.length;
    if (!n) return;
    if (reduce) { sec.classList.add('static'); return; }
    sec.style.height = (n * 100) + 'svh';
    let ticking = false, cur = -1;
    const tick = () => {
      ticking = false;
      const r = sec.getBoundingClientRect();
      const span = Math.max(1, sec.offsetHeight - innerHeight);
      const p = Math.min(1, Math.max(0, -r.top / span)) * (n - 1);
      frames.forEach((f, i) => {
        if (i === 0) return;
        const t = Math.min(1, Math.max(0, p - (i - 1)));   // 0..1 progress of this frame's entry
        f.style.clipPath = `inset(${(1 - t) * 100}% 0 0 0)`;
        const img = f.querySelector('img');
        if (img) img.style.transform = `scale(${1.08 - t * .08})`;
      });
      const idx = Math.min(n - 1, Math.round(p));
      if (idx !== cur) {
        cur = idx;
        caps.forEach((c, i) => c.classList.toggle('on', i === idx));
        if (count) count.textContent = String(idx + 1).padStart(2, '0') + ' / ' + String(n).padStart(2, '0');
      }
    };
    addEventListener('scroll', () => { if (!ticking) { ticking = true; requestAnimationFrame(tick); } }, { passive: true });
    addEventListener('resize', tick);
    tick();
  };

  T.reveal = function () {
    const els = document.querySelectorAll('[data-reveal]');
    if (reduce || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('in')); return; }
    const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  };
})(window.TAI);
