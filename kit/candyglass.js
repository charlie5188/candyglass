/* Candyglass UI, the script of the kit. The look needs none of it: this adds what a stylesheet cannot do.
   - draws the bent wall and the light of the see-through parts (menu, popover, dialog, toast), once per size
   - keys and roles of tabs and menus, tooltips, toggles, the list of a combobox, the drums of a number field, and the error state of a field for screen readers
   - Candyglass.toast(), Candyglass.confirm(), Candyglass.upload()
   - stands in where a browser does not know command/commandfor, closedby, anchor positions or view timelines yet
   Everything is found by class when it is used, so parts that an app adds later work too. Apart from the drums of a number
   field it adds nothing to the page until a part is opened, so it does not get in the way of a framework that renders the page. */
(() => {
  if (typeof document === 'undefined' || window.Candyglass) return;
  const doc = document, NS = 'http://www.w3.org/2000/svg', SHELL = '.cl-menu,.cl-popover,.cl-dialog,.cl-toast,.cl-case';
  const on = (type, fn, capture = false) => doc.addEventListener(type, fn, capture);
  const make = (tag, cls, html = '') => { const e = doc.createElement(tag); if (cls) e.className = cls; e.innerHTML = html; return e; };
  const num = (el, name) => parseFloat(getComputedStyle(el).getPropertyValue(name)) || 0;

  /* ── The shell ── Two pictures, both from one model: over the last --cl-wall pixels the top face rolls over in a quarter circle.
     bend   what lies under the roll is seen further in than it is, as through the edge of any thick clear thing.
     light  the lamp above and to the left lies on the roll as a soft band a little way in, never on the outline.
     And one drawing, only where there is a plate inside: the posts in the corners and the short ribs that run in from the wall. They
     make it a moulded case and not a sheet of glass. Only Chromium can bend what is behind; elsewhere the plastic is coloured and hazy. */
  const N = 128, IOR = 1.5, LAMP = { a: -40, t: 40 * Math.PI / 180, hs: 34, on: .95, back: .3 };   // a: where the lamp stands, 0 is up, minus is left. t: how far the surface leans where it catches it. hs: how tight the band is. back: light that went through and comes out of the far roll
  const sin = [], cos = [], ben = []; for (let i = 0; i <= N; i++) { const s = 1 - i / N, c = Math.sqrt(1 - s * s); sin.push(s); cos.push(c); ben.push((c + .35) * Math.tan(Math.asin(s) - Math.asin(s / IOR))); }
  const MAX = Math.max(...ben), DEG = 180 / Math.PI;
  const canBend = navigator.userAgentData ? navigator.userAgentData.brands.some(b => b.brand === 'Chromium') : /Chrome\//.test(navigator.userAgent);
  const off = (a, lo, hi) => { const m = ((a - lo) % 360 + 360) % 360; return m <= hi - lo ? 0 : Math.min(360 - m, m - (hi - lo)); };

  const mould = (W, H, R, w) => {
    const at = R - (R - w / 2) * Math.SQRT1_2, r = w * .31, len = w * .6, hole = r * .4, o = [];   // at: a post stands on the diagonal, in the middle of the wall
    const rib = (x, y, a, b) => o.push(`M${x} ${y}h${a}v${b}h${-a}z`);
    for (const x of [at, W - at]) for (const y of [at, H - at]) o.push(`M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0M${x - hole} ${y}a${hole} ${hole} 0 1 1 ${2 * hole} 0a${hole} ${hole} 0 1 1 ${-2 * hole} 0`);
    for (const d of [R + 6, R + 20]) {
      for (const x of [d, W - d - 3]) { rib(x, .5, 3, len); rib(x, H - len - .5, 3, len); }
      if (d === R + 6 || H > 190) for (const y of [d, H - d - 3]) { rib(.5, y, len, 3); rib(W - len - .5, y, len, 3); }
    }
    return o.join('');
  };

  const draw = (el, glass, W, H, R, wall) => {
    const [canvas, svg] = glass.children, map = doc.createElement('canvas'); canvas.width = map.width = W; canvas.height = map.height = H;
    if (el.querySelector('.cl-plate')) { svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.lastChild.setAttribute('d', mould(W, H, R, wall)); }
    const cl = canvas.getContext('2d'), cm = map.getContext('2d'), L = cl.createImageData(W, H), M = cm.createImageData(W, H), l = L.data, m = M.data;
    const lamps = [[LAMP.a - 32, LAMP.a + 32, LAMP.on], [LAMP.a + 146, LAMP.a + 214, LAMP.back]], sT = Math.sin(LAMP.t), cT = Math.cos(LAMP.t), flat = cT ** LAMP.hs;
    for (let i = 0; i < m.length; i += 4) { m[i] = m[i + 1] = 128; m[i + 2] = m[i + 3] = 255; }
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const ex = Math.min(x + .5, W - x - .5), ey = Math.min(y + .5, H - y - .5);
      if (ex > wall && ey > wall && ex + ey > R + wall) { if (x < W / 2 && ey > R) x = W - x - 2; continue; }   // the flat face: nothing to do
      const qx = R - ex, qy = R - ey; let d, ox, oy;   // d: how far in from the outline; (ox, oy): the way out
      if (qx > 0 && qy > 0) { const h = Math.hypot(qx, qy); d = R - h; if (d <= 0) continue; ox = qx / h; oy = qy / h; } else if (ex < ey) { d = ex; ox = 1; oy = 0; } else { d = ey; ox = 0; oy = 1; }
      if (d >= wall) continue; if (x < W / 2) ox = -ox; if (y < H / 2) oy = -oy;
      const i = Math.round(d / wall * N), p = (y * W + x) * 4, way = Math.atan2(ox, -oy) * DEG; let v = 0;
      m[p] = 128 - ox * ben[i] / MAX * 127; m[p + 1] = 128 - oy * ben[i] / MAX * 127; m[p + 2] = Math.max(0, i / N - .7) / .3 * 255;   // red and green: which way and how far to bend. Blue: where the flat face is
      for (const [lo, hi, k] of lamps) { const c = sin[i] * sT * Math.cos(off(way, lo, hi) / DEG) + cos[i] * cT; if (c > cT) v += k * (c ** LAMP.hs - flat); }
      l[p] = l[p + 1] = l[p + 2] = 255; l[p + 3] = Math.min(255, v * 255);
    }
    cl.putImageData(L, 0, 0); if (!canBend) return;
    cm.putImageData(M, 0, 0); const url = map.toDataURL(), pic = new Image(), f = svg.querySelector('filter'); pic.src = url;
    f.querySelector('feGaussianBlur').setAttribute('stdDeviation', num(el, '--cl-inner-haze'));
    pic.decode().catch(() => {}).then(() => {   // the picture is decoded first and put in after, so the shell is never bent by a map that is not there yet
      const im = f.firstChild; im.setAttribute('href', url); im.setAttribute('width', W); im.setAttribute('height', H);
      f.querySelector('feDisplacementMap').setAttribute('scale', (2 * MAX * wall).toFixed(1)); glass.style.setProperty('--cl-lens', `url(#${f.id})`);
    });
  };

  let count = 0; const drawn = new WeakMap();
  const later = new Map(), form = el => {
    const W = el.offsetWidth, H = el.offsetHeight, wall = num(el, '--cl-wall'), glass = el.querySelector(':scope>.cl-glass'), bar = el.querySelector(':scope>.cl-bar'); if (!W || !H || !wall || !glass) return;
    if (bar) glass.style.setProperty('--cl-top', bar.offsetTop + bar.offsetHeight + 'px');   // where the first plastic ends
    const R = Math.min(parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0, W / 2, H / 2), now = [W, H, R, wall].join();
    if (drawn.get(glass) !== now) { drawn.set(glass, now); draw(el, glass, W, H, R, wall); }
  };
  // a menu is drawn at once. The case of an app changes its size with the window, step by step, so it is drawn when that has settled; until then the last picture is stretched
  const seen = new ResizeObserver(all => { for (const { target: el } of all) { const big = el.matches('.cl-case') && drawn.has(el.querySelector(':scope>.cl-glass')); clearTimeout(later.get(el)); big ? later.set(el, setTimeout(form, 120, el)) : form(el); } });
  const shell = el => {
    if (el.querySelector(':scope>.cl-glass')) return;
    const id = 'cl-lens-' + ++count, g = make('div', 'cl-glass', `<canvas></canvas><svg class="cl-mould"><filter id="${id}" x="0" y="0" width="100%" height="100%" color-interpolation-filters="sRGB"><feImage x="0" y="0" preserveAspectRatio="none" result="m"/><feDisplacementMap in="SourceGraphic" in2="m" scale="0" xChannelSelector="R" yChannelSelector="G" result="b"/><feGaussianBlur in="SourceGraphic" result="h"/><feColorMatrix in="m" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 1 0 0" result="f"/><feComposite in="h" in2="f" operator="in" result="hf"/><feMerge result="s"><feMergeNode in="b"/><feMergeNode in="hf"/></feMerge><feFlood style="flood-color:var(--cl-dye)" result="d"/><feBlend in="d" in2="s" mode="multiply"/></filter><path/></svg>`);
    g.setAttribute('aria-hidden', 'true'); el.prepend(g); seen.observe(el, { box: 'border-box' });
  };

  /* ── Opening ── popovertarget and command are the browser's own; here is only what goes with them. */
  let last; on('click', e => { last = e.target.closest?.('[popovertarget]') || last; }, true);
  const keyOf = pop => last?.getAttribute('popovertarget') === pop.id ? last : doc.querySelector(`[popovertarget="${CSS.escape(pop.id)}"]`);   // several keys may open one menu, such as the rows of a table
  on('beforetoggle', e => { const el = e.target; if (e.newState !== 'open' || !el.matches?.(SHELL)) return; shell(el);
    if (el.matches('.cl-menu:not(.cl-options)')) { if (!el.role) el.role = 'menu'; for (const i of el.querySelectorAll('.cl-item')) { if (!i.role) i.role = 'menuitem'; i.tabIndex = -1; } } }, true);
  on('toggle', e => { const el = e.target; if (e.newState !== 'open' || !el.matches?.('.cl-menu,.cl-popover')) return;
    if (el.matches('.cl-options')) return; if (!place.native) place(el);
    if (el.matches('.cl-menu')) (el.querySelector('[aria-checked="true"]') || items(el)[0])?.focus({ preventScroll: true }); }, true);
  const place = (pop, key = keyOf(pop)) => { if (!key) return; const k = key.getBoundingClientRect(), W = pop.offsetWidth, H = pop.offsetHeight, vw = doc.documentElement.clientWidth, vh = innerHeight;
    const under = k.bottom + 6 + H <= vh - 8 || k.top - 6 - H < 8; pop.style.top = (under ? k.bottom + 6 : k.top - 6 - H) + 'px'; pop.style.left = Math.max(8, Math.min(vw - W - 8, pop.classList.contains('cl-end') ? k.right - W : k.left)) + 'px';
    addEventListener('scroll', ev => { if (ev.target.contains?.(key)) pop.hidePopover(); }, { capture: true, once: true }); };
  place.native = CSS.supports('position-area', 'bottom');

  if (!('commandForElement' in HTMLButtonElement.prototype)) on('click', e => { const b = e.target.closest?.('button[commandfor]'), el = b && doc.getElementById(b.getAttribute('commandfor')); if (!el || b.disabled) return;
    const c = b.getAttribute('command'); if (c === 'show-modal' && !el.open) el.showModal(); else if (c === 'close') el.close(b.value); else if (c.endsWith('-popover')) el[c.replace(/-(p)opover/, 'Popover')](); });
  if (!('closedBy' in HTMLDialogElement.prototype)) on('click', e => { const d = e.target; if (!d.matches?.('dialog.cl-dialog[closedby="any"][open]')) return; const r = d.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) d.close(); });

  /* ── Menu ── */
  const items = m => [...m.querySelectorAll('.cl-item:not(:disabled,[aria-disabled="true"])')];
  let typed = '', typedAt = 0;
  on('click', e => { const i = e.target.closest?.('.cl-menu .cl-item'); if (i && !e.defaultPrevented) i.closest('.cl-menu').hidePopover?.(); });
  on('pointermove', e => { const i = e.target.closest?.('.cl-menu .cl-item'); if (i && doc.activeElement !== i && e.pointerType === 'mouse') i.focus({ preventScroll: true }); });   // one row is lit, whether by mouse or by key
  on('keydown', e => {
    const menu = e.target.closest?.('.cl-menu'); if (menu && !e.defaultPrevented) {
      const all = items(menu), at = all.indexOf(doc.activeElement), n = all.length; let to;
      if (e.key === 'ArrowDown') to = (at + 1) % n; else if (e.key === 'ArrowUp') to = (at - 1 + n) % n; else if (e.key === 'Home') to = 0; else if (e.key === 'End') to = n - 1;
      else if (e.key === 'Tab') return menu.hidePopover();
      else if (e.key.length === 1 && e.key !== ' ' && !e.metaKey && !e.ctrlKey) { typed = e.timeStamp - typedAt > 600 ? e.key : typed + e.key; typedAt = e.timeStamp; const t = typed.toLowerCase(); to = [...all.keys()].map(k => (k + at + (typed.length === 1 ? 1 : 0)) % n).find(k => all[k].textContent.trim().toLowerCase().startsWith(t)); }
      if (to >= 0) { e.preventDefault(); all[to].focus(); }
      return;
    }
    /* ── Tabs ── One stop for the Tab key; the arrows go from one to the next and open it. */
    const tab = e.target.closest?.('[role="tablist"] .cl-tab'); if (!tab || e.defaultPrevented) return;
    const all = [...tab.closest('[role="tablist"]').querySelectorAll('.cl-tab:not(:disabled)')], at = all.indexOf(tab), rtl = getComputedStyle(tab).direction === 'rtl' ? -1 : 1, step = { ArrowRight: rtl, ArrowLeft: -rtl, ArrowDown: 1, ArrowUp: -1 }[e.key];
    const upright = !!tab.closest('.cl-vertical'), to = e.key === 'Home' ? 0 : e.key === 'End' ? all.length - 1 : step && /Down|Up/.test(e.key) === upright ? (at + step + all.length) % all.length : -1;
    if (to >= 0) { e.preventDefault(); all[to].focus(); all[to].click(); }
  });
  on('click', e => { const tab = e.target.closest?.('[role="tablist"] .cl-tab'); if (!tab || e.defaultPrevented || tab.ariaSelected === 'true') return;
    for (const t of tab.closest('[role="tablist"]').querySelectorAll('.cl-tab')) { const me = t === tab, page = doc.getElementById(t.getAttribute('aria-controls')); t.ariaSelected = String(me); t.tabIndex = me ? 0 : -1; if (page) page.hidden = !me; }
    tab.scrollIntoView({ block: 'nearest', inline: 'nearest' }); tab.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: { tab } })); });
  let asked = 0; const light = () => { asked = 0; for (const p of doc.querySelectorAll('.cl-tabpanel:not([hidden])')) { const t = p.id && doc.querySelector(`.cl-tab[aria-controls="${CSS.escape(p.id)}"]`); if (!t || t.closest('.cl-vertical')) continue; const r = t.getBoundingClientRect(); p.style.setProperty('--cl-tab', (r.left + r.width / 2 - p.getBoundingClientRect().left).toFixed(1) + 'px'); } };   // where the open tab stands, for its light on the page below
  const ask = () => { asked ||= requestAnimationFrame(light); };
  addEventListener('resize', ask); on('scroll', e => { if (e.target.matches?.('.cl-tabs')) ask(); }, true);

  /* ── Tooltip ── data-cl-tip="Words", or data-cl-tip alone: then it says the aria-label. Rests a moment under the mouse, comes at once with the keyboard, and only one at a time. */
  let tip, tipFor, tipTimer;
  const hideTip = () => { clearTimeout(tipTimer); tipFor = null; if (tip?.matches(':popover-open')) tip.hidePopover(); };
  const showTip = el => { if (!el.isConnected || tipFor !== el) return; const words = el.dataset.clTip || el.ariaLabel; if (!words) return; if (!tip) { tip = make('span', 'cl-tooltip'); tip.popover = 'manual'; tip.setAttribute('aria-hidden', 'true'); }   // hidden: a reader has the name from the key itself
    (el.closest('dialog,[popover]') || doc.body).append(tip); tip.textContent = words; tip.showPopover(); const r = el.getBoundingClientRect(), W = tip.offsetWidth, H = tip.offsetHeight, up = r.top - H - 8 >= 8;
    tip.style.left = Math.max(8, Math.min(doc.documentElement.clientWidth - W - 8, r.left + r.width / 2 - W / 2)) + 'px'; tip.style.top = (up ? r.top - H - 8 : r.bottom + 8) + 'px'; };
  const wantTip = (el, wait) => { if (tipFor === el) return; hideTip(); if (!el) return; tipFor = el; tipTimer = setTimeout(showTip, wait, el); };
  on('pointerover', e => { if (e.pointerType === 'mouse') wantTip(e.target.closest?.('[data-cl-tip]') || null, 450); });
  on('focusin', e => { const el = e.target.closest?.('[data-cl-tip]'); if (el?.matches(':focus-visible')) wantTip(el, 0); });
  on('focusout', hideTip); on('pointerdown', hideTip); on('keydown', e => { if (e.key === 'Escape') hideTip(); }, true); addEventListener('scroll', hideTip, true);

  /* ── Fields ── The browser checks (required, type, pattern); the stylesheet shows it. This tells a screen reader. */
  const check = e => { const el = e.target; if (!el.matches?.('.cl-field :is(input,textarea)')) return; requestAnimationFrame(() => { const bad = el.matches(':user-invalid'); if (bad) { el.ariaInvalid = 'true'; el._clear = 1; } else if (el._clear) { el.removeAttribute('aria-invalid'); el._clear = 0; } }); };
  on('focusout', check); on('input', check); on('invalid', check, true);

  /* ── Toggle ── It stays down until it is pressed again. preventDefault() on the click leaves aria-pressed to the app. */
  on('click', e => { const b = e.target.closest?.('.cl-toggle'); if (!b || e.defaultPrevented) return; b.ariaPressed = String(b.ariaPressed !== 'true'); b.dispatchEvent(new CustomEvent('cl-change', { bubbles: true, detail: { pressed: b.ariaPressed === 'true' } })); });

  /* ── Keyboard shortcut ── A cap on the page goes down with the real key. */
  const CAPS = { Meta: '⌘', Control: 'Ctrl', Alt: '⌥', Shift: '⇧', Enter: '↵', Escape: 'Esc', Backspace: 'Del', Delete: 'Del', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→', ' ': 'Space' };
  on('keydown', e => { const k = CAPS[e.key] || e.key?.toUpperCase(); for (const c of doc.querySelectorAll('.cl-kbd')) { const t = c.textContent.trim(); if (t === k || t.toUpperCase() === k) c.classList.add('cl-down'); } });
  const lift = () => doc.querySelectorAll('.cl-kbd.cl-down').forEach(c => c.classList.remove('cl-down')); on('keyup', lift); addEventListener('blur', lift);

  /* ── Combobox ── A text field with a <datalist>. The browser's list gives way to one of the kit when the field is first used; the markup stays plain and
     works without this script too. The caret stays in the field: the arrows move the mark, Enter takes it. Only what is on the list counts, and anything
     else goes back to the last choice when the field is left; with data-cl-free on the input, any text may stay. */
  const fold = s => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase(), combos = new WeakMap();   // Zurich finds Zürich
  const combo = inp => { if (combos.has(inp)) return combos.get(inp); const src = inp.list; if (!src) return;
    const field = inp.closest('.cl-field'), id = 'cl-list-' + ++count, pop = make('div', 'cl-menu cl-options', `<div class="cl-scroll" role="listbox" id="${id}"></div>`), box = pop.firstChild; let val = inp.value, now = [], hot = -1;
    pop.popover = 'manual'; box.ariaLabel = inp.ariaLabel || inp.labels?.[0]?.textContent || ''; field.style.anchorName = pop.style.positionAnchor = '--' + id; inp.removeAttribute('list'); inp.autocomplete = 'off'; inp.role = 'combobox'; inp.setAttribute('aria-autocomplete', 'list'); inp.setAttribute('aria-controls', id); inp.ariaExpanded = 'false';
    const all = () => [...src.options].map(o => o.value), isOpen = () => pop.matches(':popover-open'), same = t => all().find(v => fold(v) === fold(t));
    const mark = i => { hot = i; [...box.children].forEach((c, n) => c.ariaSelected = String(n === i)); const c = now.length && box.children[i]; if (c) { inp.setAttribute('aria-activedescendant', c.id); c.scrollIntoView({ block: 'nearest' }); } else inp.removeAttribute('aria-activedescendant'); };
    const close = () => { if (isOpen()) pop.hidePopover(); inp.ariaExpanded = 'false'; inp.removeAttribute('aria-activedescendant'); };
    const open = every => { const q = fold(inp.value.trim()), vs = all(); now = every || !q ? vs : [...vs.filter(v => fold(v).startsWith(q)), ...vs.filter(v => !fold(v).startsWith(q) && fold(v).split(/[\s-]/).some(w => w.startsWith(q)))];
      box.replaceChildren(...now.map((v, n) => { const o = make('div', 'cl-item'); o.role = 'option'; o.id = `${id}-${n}`; o.textContent = v; if (v === val) o.ariaChecked = 'true'; return o; })); if (!now.length) { const o = make('div', 'cl-none'); o.textContent = inp.dataset.clNone || 'No match'; box.append(o); }
      if (!isOpen()) { (inp.closest('dialog,[popover]') || doc.body).append(pop); pop.style.minWidth = field.offsetWidth + 'px'; pop.showPopover(); inp.ariaExpanded = 'true'; } if (!place.native) place(pop, field); mark(now.length ? Math.max(0, every ? now.indexOf(val) : 0) : -1); };
    const take = v => { val = inp.value = v; close(); for (const t of ['input', 'change']) { taking = true; inp.dispatchEvent(new Event(t, { bubbles: true })); taking = false; } inp.setSelectionRange(v.length, v.length); };
    pop.addEventListener('pointerdown', e => e.preventDefault()); pop.addEventListener('mousedown', e => e.preventDefault());   // the caret stays where it is
    pop.addEventListener('pointermove', e => { const n = [...box.children].indexOf(e.target.closest('.cl-item')); if (n >= 0 && n !== hot) mark(n); }); pop.addEventListener('click', e => { const o = e.target.closest('.cl-item'); if (o) { e.stopPropagation(); take(o.textContent); } });
    const it = { isOpen, open, close, take, step: d => mark((hot + d + now.length) % now.length), pick: () => { if (now[hot] !== undefined) take(now[hot]); }, back: () => { inp.value = val; close(); },
      settle: () => { if (!('clFree' in inp.dataset)) inp.value = inp.value.trim() ? same(inp.value) ?? val : ''; val = inp.value; } }; combos.set(inp, it); return it; };
  let taking = false; const comboOf = e => e.target.matches?.('.cl-combobox input') ? combo(e.target) : null;
  on('focusin', comboOf); on('click', e => { const c = comboOf(e); if (c && !c.isOpen() && !e.target.disabled && !e.target.readOnly) { e.target.select(); c.open(true); } });
  on('input', e => { if (!taking) comboOf(e)?.open(false); }); on('change', e => { if (!taking) comboOf(e)?.settle(); }, true); on('focusout', e => { const c = comboOf(e); if (c) { c.close(); c.settle(); } });
  on('keydown', e => { const c = comboOf(e); if (!c || e.isComposing) return; const d = { ArrowDown: 1, ArrowUp: -1 }[e.key], up = c.isOpen(); if (d) { e.preventDefault(); up ? c.step(d) : c.open(true); } else if (up && e.key === 'Enter') { e.preventDefault(); c.pick(); } else if (up && e.key === 'Escape') { e.preventDefault(); c.back(); } });

  /* ── Number field ── The drums follow the browser's own number field, which lies over them. Whole numbers from nought up; for others the plain field stays.
     If an app sets the value itself, it has to send an input event after it. */
  const reels = new WeakMap(), calm = matchMedia('(prefers-reduced-motion:reduce)'), FIGS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 0].map(n => `<u>${n}</u>`).join('');
  const reel = inp => { if (reels.has(inp)) return; if (!(+inp.min >= 0) || inp.min === '' || inp.step && +inp.step % 1) return reels.set(inp, () => {});
    const box = inp.parentNode, hold = () => Math.max(0, Math.round(+inp.value || 0)); let at = hold(), raf = 0, last = 0;
    const paint = () => { const n = Math.max(String(inp.max || '').length || 3, String(Math.round(at)).length); let ds = box.querySelectorAll('i'); while (ds.length < n) { const d = make('i', '', `<b>${FIGS}</b>`); d.setAttribute('aria-hidden', 'true'); box.append(d); ds = box.querySelectorAll('i'); }
      ds.forEach((d, i) => { const p = 10 ** (ds.length - 1 - i), k = Math.floor(at / p + 1e-6); d.firstChild.style.transform = `translateY(${-((k + Math.max(0, at - k * p - (p - 1))) % 10) / 11 * 100}%)`; }); };   // a drum stands still until all those right of it are on their way from nine to nought
    const go = t => { const v = hold(); at += (v - at) * (1 - Math.exp(-Math.min(40, t - last) / 70)); last = t; if (Math.abs(v - at) < .004) at = v; paint(); raf = at === v ? 0 : requestAnimationFrame(go); };
    paint(); reels.set(inp, () => { if (calm.matches) { at = hold(); paint(); } else if (!raf) { last = performance.now(); raf = requestAnimationFrame(go); } }); };
  const roll = e => { if (e.target.matches?.('.cl-counter input')) { reel(e.target); reels.get(e.target)(); } };
  on('input', roll); on('change', e => { const i = e.target; if (!i.matches?.('.cl-counter input')) return; const v = Math.min(i.max === '' ? Infinity : +i.max, Math.max(i.min === '' ? -Infinity : +i.min, +i.value || 0)); if (i.value !== String(v)) i.value = v; ends(i); roll(e); }, true);
  on('focusin', e => { if (e.target.matches?.('.cl-counter input')) e.target.select(); });   // no caret is seen on a drum, so what is typed takes the place of what was there
  const ends = i => i.closest('.cl-number-field')?.querySelectorAll('[data-cl-step]').forEach(b => { const end = +b.dataset.clStep < 0 ? i.min : i.max; b.disabled = i.disabled || end !== '' && +i.value === +end; });
  const nudge = b => { const i = b.closest('.cl-number-field')?.querySelector('input'); if (!i || b.disabled) return; +b.dataset.clStep < 0 ? i.stepDown(-b.dataset.clStep) : i.stepUp(+b.dataset.clStep); i.dispatchEvent(new Event('input', { bubbles: true })); i.dispatchEvent(new Event('change', { bubbles: true })); };
  let runs = 0, ran = false; const halt = () => clearTimeout(runs);
  on('click', e => { const b = e.target.closest?.('[data-cl-step]'); if (b) { if (!ran) nudge(b); ran = false; } });
  on('pointerdown', e => { const b = e.target.closest?.('[data-cl-step]'); ran = false; if (!b || e.button) return; let gap = 130; const go = () => { ran = true; nudge(b); gap = Math.max(34, gap * .92); if (!b.disabled) runs = setTimeout(go, gap); }; halt(); runs = setTimeout(go, 420); });   // held, it runs
  for (const t of ['pointerup', 'pointercancel', 'dragstart']) on(t, halt, true);
  const counters = () => doc.querySelectorAll('.cl-counter input').forEach(i => { if (!reels.has(i)) { reel(i); ends(i); } });

  /* ── File upload ── Candyglass.upload('#files', async (file, { progress, signal }) => { … progress(.4) … }, { onRemove })
     The app sends the file and says how far it is, from 0 to 1. When the promise is kept the disc is in; when it fails the disc comes back and the drive says so.
     signal is aborted by the eject key. */
  const upload = (where, send, { onRemove, text = {} } = {}) => { const el = typeof where === 'string' ? doc.querySelector(where) : where, inp = el.querySelector('input[type="file"]');
    const say = { drop: 'Drop a file here', choose: 'Choose', cancel: 'Cancel upload', eject: 'Remove file', failed: 'The file could not be sent. Try again.', ...text }, wait = ms => new Promise(f => setTimeout(f, ms)), size = n => n < 1e3 ? n + ' B' : n < 1e6 ? Math.round(n / 1e3) + ' KB' : (n / 1e6).toFixed(1) + ' MB';
    const bay = make('div', 'cl-bay', '<span class="cl-said" role="status"></span><span class="cl-button cl-pick"><span></span></span><button class="cl-button cl-square cl-eject" type="button"><svg class="cl-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 6l7 8H5zM5 18h14"/></svg></button><i class="cl-disc" aria-hidden="true"><b><span></span></b></i>'), lip = make('div', 'cl-lip', '<i class="cl-led" aria-hidden="true"></i><span class="cl-percent" role="progressbar" aria-valuemin="0" aria-valuemax="100" hidden></span>');
    const [said, pick, key, disc] = bay.children, pc = lip.lastChild; let turn = 0, stop; said.textContent = say.drop; pick.firstChild.textContent = say.choose; pick.append(inp); el.append(bay, lip); el.dataset.state = '';
    const HELD = 6.3, IN = 11.2, em = v => `0 ${v}em`, move = (to, ms, ease, from) => disc.animate([{ translate: from || getComputedStyle(disc).translate }, { translate: em(to) }], { duration: calm.matches ? 1 : ms, easing: ease, fill: 'forwards' }).finished.catch(() => {});
    const load = async file => { const n = ++turn, cold = () => n !== turn, t0 = performance.now(); stop = new AbortController(); disc.querySelector('span').textContent = file.name.replace(/(.)\.[^.]{1,5}$/, '$1'); disc.style.visibility = 'visible'; el.dataset.state = 'busy'; key.ariaLabel = say.cancel; pc.hidden = false; pc.ariaLabel = file.name;
      let p = 0; const show = v => { if (cold()) return; p = Math.max(0, Math.min(1, v)); pc.ariaValueNow = String(Math.round(p * 100)); pc.textContent = `${pc.ariaValueNow}% of ${size(file.size)}`; }; show(0);
      const job = Promise.resolve().then(() => send?.(file, { signal: stop.signal, progress: v => { show(v); if (seated && !cold()) move(HELD + (IN - HELD) * p, 260, 'linear'); } })).then(() => null, e => e || true); let seated = false;
      await move(HELD, 240, 'cubic-bezier(.2,.8,.3,1)', em(-10.5)); await wait(110); if (cold()) return; seated = true; move(HELD + (IN - HELD) * p, 260, 'linear'); const bad = await job; if (cold()) return;
      if (bad) { console.error(bad); said.textContent = say.failed; return out('error'); } await wait(Math.max(0, 700 - (performance.now() - t0))); if (cold()) return; show(1); await move(IN, 320, 'cubic-bezier(.4,0,.45,1)'); if (cold()) return;   // the least time a small file takes, or the disc is gone before one saw what it was
      disc.style.visibility = 'hidden'; pc.hidden = true; const name = make('b'), much = make('small'); name.textContent = file.name; much.textContent = size(file.size); said.replaceChildren(name, much); key.ariaLabel = say.eject; el.dataset.state = 'full'; };
    const out = async state => { const n = ++turn; pc.hidden = true; el.dataset.state = state; inp.value = ''; disc.style.visibility = 'visible'; await move(HELD, 220, 'cubic-bezier(.2,.8,.3,1)'); await wait(calm.matches ? 0 : 120); if (n !== turn) return; await move(-11.4, 240, 'cubic-bezier(.5,0,.8,.5)'); if (n === turn) disc.style.visibility = 'hidden'; };
    key.addEventListener('click', () => { const was = el.dataset.state; stop?.abort(); said.textContent = say.drop; out(''); if (was === 'full') onRemove?.(); inp.focus({ preventScroll: true }); });
    inp.addEventListener('change', () => { if (inp.files[0]) load(inp.files[0]); });
    const files = e => [...e.dataTransfer?.types || []].includes('Files'); let deep = 0; const away = () => { deep = 0; delete el.dataset.over; };
    el.addEventListener('dragenter', e => { if (files(e)) { e.preventDefault(); deep++; el.dataset.over = ''; } }); el.addEventListener('dragover', e => { if (files(e)) { e.preventDefault(); e.dataTransfer.dropEffect = 'copy'; } }); el.addEventListener('dragleave', () => { if (--deep <= 0) away(); }); el.addEventListener('drop', e => { e.preventDefault(); away(); const f = e.dataTransfer.files[0]; if (f && !/busy|full/.test(el.dataset.state)) load(f); }); };

  /* ── Slider ── Only where the browser cannot tell the line where its cap is. */
  const fill = el => { const lo = +(el.min || 0), hi = +(el.max || 100); el.style.setProperty('--cl-v', (el.value - lo) / (hi - lo) * 100 + '%'); };
  const byHand = !CSS.supports('animation-timeline', '--a') && !CSS.supports('selector(::-moz-range-progress)');
  const fills = () => { if (byHand) doc.querySelectorAll('.cl-slider').forEach(fill); };
  if (byHand) on('input', e => { if (e.target.matches?.('.cl-slider')) fill(e.target); });

  /* ── Toast ── Candyglass.toast('Draft saved') · Candyglass.toast('Message deleted', { action: 'Undo', onAction }) */
  let bar, say, barTimer, left = 0, since = 0;
  const run = () => { since = performance.now(); barTimer = setTimeout(hideBar, left); }, hold = () => { clearTimeout(barTimer); left -= performance.now() - since; left = Math.max(left, 1500); };
  const hideBar = () => { clearTimeout(barTimer); if (bar?.matches(':popover-open')) bar.hidePopover(); };
  const toast = (text, { action, onAction, ms = action ? 8000 : 4000 } = {}) => {
    if (!bar) { bar = make('div', 'cl-toast'); bar.popover = 'manual'; for (const t of ['pointerenter', 'focusin']) bar.addEventListener(t, hold); for (const t of ['pointerleave', 'focusout']) bar.addEventListener(t, run); say = make('div', 'cl-live'); say.role = 'status'; }   // it waits while you are on it
    const top = [...doc.querySelectorAll('dialog:modal')].pop() || doc.body; hideBar(); if (bar.parentNode !== top) top.append(bar, say);   // under an open dialog nothing outside it can be pressed
    top.addEventListener?.('close', () => { if (bar.parentNode === top) { const was = bar.matches(':popover-open'); doc.body.append(bar, say); if (was) bar.showPopover(); } }, { once: true });
    bar.querySelectorAll(':scope>:not(.cl-glass)').forEach(n => n.remove()); const words = make('span'); words.textContent = text; bar.append(words);
    if (action) { const b = make('button', 'cl-button'); b.type = 'button'; b.textContent = action; b.onclick = () => { hideBar(); onAction?.(); }; bar.append(b); }
    bar.showPopover(); say.textContent = ''; setTimeout(() => { say.textContent = text; }, 60); left = ms; run(); return hideBar;
  };

  /* ── Confirm ── if (await Candyglass.confirm({ title: 'Delete the draft?', text: 'It cannot be brought back.', ok: 'Delete', danger: true })) … */
  const confirm = ({ title, text = '', ok = 'OK', cancel = 'Cancel', danger = false }) => new Promise(done => {
    const id = 'cl-ask-' + ++count, d = make('dialog', 'cl-dialog', `<div class="cl-plate"><h2 id="${id}"></h2><p id="${id}p"></p></div><form method="dialog" class="cl-actions"><button class="cl-button" value=""></button><button class="cl-button cl-primary${danger ? ' cl-danger' : ''}" value="ok"></button></form>`);
    const [h, p] = d.firstChild.children, [no, yes] = d.lastChild.children; h.textContent = title; p.textContent = text; no.textContent = cancel; yes.textContent = ok; if (!text) p.remove(); else d.setAttribute('aria-describedby', id + 'p');
    d.role = 'alertdialog'; d.setAttribute('aria-labelledby', id); d.setAttribute('closedby', 'any'); (danger ? no : yes).autofocus = true;   // what cannot be undone is never one stray Return away
    d.addEventListener('close', () => { done(d.returnValue === 'ok'); setTimeout(() => d.remove(), 400); }, { once: true }); doc.body.append(d); d.showModal();
  });

  window.Candyglass = { toast, confirm, upload };
  const cases = () => doc.querySelectorAll('.cl-case').forEach(shell);
  const start = () => { ask(); fills(); counters(); cases(); doc.fonts?.ready.then(ask); new MutationObserver(all => { if (all.some(m => m.type === 'attributes' || m.addedNodes.length)) { ask(); fills(); counters(); cases(); } }).observe(doc.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ['aria-selected'] }); };
  doc.readyState === 'loading' ? on('DOMContentLoaded', start) : start();
})();
