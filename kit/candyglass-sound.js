/* Candyglass UI, sounds. Optional: leave this file out and the kit is silent. Load it after candyglass.js.
     Candyglass.sound(true)    on      Candyglass.sound(false)    off      Candyglass.sound()    is it on?
   Off until your page turns it on. Nobody expects a web page to make noise, so let people decide, and remember their choice yourself.

   Four kinds of sound, and no more:
     key      buttons, the segmented control, menu items: a rubber key over a metal dome, down and, lighter, up. Ghost keys and menu items have no cap, so they only give, with a soft "pup"
     switch   switch, checkbox and radio: the same dome, smaller
     notch    a slider or a knob: one tick for every step, at most twenty from end to end, and a knock where it stops. A dial ticks for every rib
     lamp     a tab or a row of a list becomes the chosen one: a small relay closes, and the lamp warms up
   Nothing is loaded: they are short bursts of filtered noise and a few tones, made here. A key pressed on the keyboard is silent, a choice made with it is not.
   PROTOTYPE: the levels were measured, not tuned by ear on many speakers. */
(() => {
  'use strict';
  if (!window.Candyglass) return console.error('Candyglass: load candyglass.js before candyglass-sound.js.'); if (Candyglass.sound) return;
  const doc = document, clock = () => performance.now(); let on = false, ctx = null, sounding = 0, asleep = true, nod = 0;

  /* ── The engine ── An open sound output can be heard even when it plays nothing: the computer powers its amplifier for it, and that has a hiss of its own. So the engine is put to sleep 0.4 s after the last sound, and the next one wakes it, which takes about 5 ms.
     sounding: how many sources are still to end. asleep is kept by hand: the state only changes some time after suspend() was asked for, and a sound that came just then would be lost */
  const engine = () => { if (ctx) return ctx; const c = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'balanced' }), b = c.createBuffer(1, Math.round(c.sampleRate * .1), c.sampleRate), d = b.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; c._noise = b; c.suspend(); sounding = 0; asleep = true; return ctx = c; };
  const rest = c => { clearTimeout(nod); nod = setTimeout(() => { if (sounding || asleep || c !== ctx) return; asleep = true; c.suspend(); }, 400 + 1000 * (c.outputLatency || 0)); };
  const run = (c, s, t, end) => { sounding++; s.addEventListener('ended', () => { if (c !== ctx) return; sounding--; rest(c); }, { once: true }); s.start(t); s.stop(end); };
  const play = f => { if (!on || navigator.userActivation && !navigator.userActivation.hasBeenActive) return;   // a page may not sound before the first press
    try { const c = engine(); clearTimeout(nod); if (asleep || c.state !== 'running') { asleep = false; c.resume(); } f(c, c.currentTime); if (!sounding) rest(c); } catch (_) {} };   // no sound is no reason to fail
  const burst = (c, t, peak, dec, filters, att = 0) => { const s = c.createBufferSource(), g = c.createGain(); s.buffer = c._noise; let n = s; for (const [type, f, q] of filters) { const b = c.createBiquadFilter(); b.type = type; b.frequency.value = f; if (q) b.Q.value = q; n.connect(b); n = b; }
    g.gain.setValueAtTime(att ? .0001 : peak, t); if (att) g.gain.linearRampToValueAtTime(peak, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + att + dec); n.connect(g).connect(c.destination); run(c, s, t, t + att + dec + .02); };
  const tone = (c, t, type, f, f2, peak, att, dec) => { const s = c.createOscillator(), g = c.createGain(); s.type = type; s.frequency.setValueAtTime(f, t); s.frequency.exponentialRampToValueAtTime(f2, t + att + dec); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(peak, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + att + dec); s.connect(g).connect(c.destination); run(c, s, t, t + att + dec + .02); };

  /* ── The sounds ── hz: how heavy the part is (lower is heavier), vol: how loud, body: how much of a low knock */
  const dome = ([hz, vol, body], up) => play((c, t) => { if (up) { hz = Math.min(3200, hz * 1.5); vol *= .55; } const p = (hz / 1700) ** .4, v = vol * 3.7; burst(c, t, v, .006, [['highpass', 2600], ['bandpass', 4000 * p, 1.4]]);
    if (up) return; burst(c, t + .004, v * .6, .005, [['highpass', 3200], ['bandpass', 5200 * p, 1.6]]); tone(c, t, 'triangle', 560, 400, body * .35, .0006, .022); });   // two tiny ticks 4 ms apart, as the dome snaps through
  const pup = up => play((c, t) => { if (up) { tone(c, t, 'sine', 210, 350, .07, .004, .035); burst(c, t, .03, .014, [['lowpass', 1300]], .003); } else { tone(c, t, 'sine', 330, 150, .12, .005, .055); burst(c, t, .07, .022, [['lowpass', 850]], .004); } });
  const notch = () => play((c, t) => burst(c, t, .11, .004, [['bandpass', 3000 + Math.random() * 500, 1.8]]));
  const knock = () => play((c, t) => { burst(c, t, .3, .012, [['bandpass', 820, 1.4]]); tone(c, t, 'sine', 190, 120, .05, .002, .035); });
  let lit = 0; const lamp = () => { if (clock() - lit < 160) return; lit = clock(); play((c, t) => { t += .03; burst(c, t, .3, .003, [['bandpass', 3600, 1.2]]); burst(c, t + .011, .14, .003, [['bandpass', 4600, 1.4]]); tone(c, t + .012, 'sine', 1240, 1320, .015, .028, .19); tone(c, t + .02, 'sine', 2480, 2640, .005, .03, .13); }); };   // the relay closes and bounces once, then the filament

  /* ── Who makes which ── The first that fits. A tab and a row only tick: what answers there is the lamp */
  const PARTS = [['.cl-segmented label', [1300, .12, .13]], ['.cl-tab', [1900, .07, .04], true], ['.cl-row', [2100, .055, .03], true], ['.cl-item'], ['.cl-checkbox', [2700, .08, .02]], ['.cl-radio', [1600, .1, .08]], ['.cl-switch', [2600, .09, .03]], ['.cl-button.cl-ghost:not(.cl-toggle)'], ['.cl-toggle', [1500, .1, .1]], ['.cl-button,.cl-select', [1700, .1, .08]]];
  const DEAD = ':disabled,[disabled],[aria-disabled="true"],[aria-busy="true"]'; let pressed = null;
  const down = e => { pressed = null; if (e.button || !e.isPrimary || !e.target.closest) return; let el, part; for (part of PARTS) if (el = e.target.closest(part[0])) break; if (!el || el.matches(DEAD) || el.querySelector('input:disabled')) return; pressed = el;
    const [, v, once] = part, go = up => v ? dome(v, up) : pup(up), touch = e.pointerType === 'touch'; if (!touch) go();   // a finger may be about to scroll: it is a press only once it has been lifted
    const end = q => { if (q.pointerId !== e.pointerId) return; removeEventListener('pointerup', end, true); removeEventListener('pointercancel', end, true); if (q.type === 'pointercancel') return; if (touch) go(); else if (!once) setTimeout(go, 25, true); }; addEventListener('pointerup', end, true); addEventListener('pointercancel', end, true); };

  const at = new WeakMap(); const slide = e => { const s = e.target; if (!s.matches?.('.cl-slider,.cl-knob>input,.cl-dial>input') || !e.isTrusted && !s.closest('.cl-turn')) return;   // not when a script sets the value. A knob in someone's hand (cl-turn) does so by script too
    const lo = +(s.min || 0), hi = +(s.max || 100), n = Math.min(s.closest('.cl-dial') ? 1e4 : 20, Math.max(1, Math.round((hi - lo) / (+s.step || 1)))), p = (s.value - lo) / (hi - lo), was = at.get(s) || { n: -1, t: 0 }, k = Math.round(p * n), end = p <= 0 || p >= 1;
    if (end && !was.end) knock(); else if (!end && k !== was.n && clock() - was.t < 42) return; else if (!end && k !== was.n) { notch(); was.t = clock(); } at.set(s, { ...was, n: k, end }); };

  /* A lamp comes on where the hand is, not when the page moves the choice by itself, such as a list of contents that follows the scrolling */
  const chosen = new MutationObserver(all => { for (const { target: e, attributeName: a, oldValue: was } of all) { const v = e.getAttribute(a); if (v && v !== 'false' && (!was || was === 'false') && e.matches('.cl-tab,.cl-row') && (e === pressed || e.contains(doc.activeElement))) return lamp(); } });

  const wake = () => { if (on && ctx && !asleep && ctx.state !== 'running') ctx.resume(); };   // an iPhone lets a page start its sound at the end of a tap, not at its beginning
  const HEAR = [['pointerdown', down], ['input', slide], ['click', wake]];
  const sound = want => { if (want === undefined || !!want === on) return on; on = !!want; for (const [t, f] of HEAR) (on ? addEventListener : removeEventListener)(t, f, true);
    if (on) { chosen.observe(doc.documentElement, { subtree: true, attributes: true, attributeOldValue: true, attributeFilter: ['aria-selected', 'aria-current'] }); try { engine(); } catch (_) {} if (navigator.userActivation?.isActive) dome([2600, .09, .03]); }   // it answers the press that turned it on
    else { chosen.disconnect(); clearTimeout(nod); ctx?.close(); ctx = null; } return on; };
  Candyglass.sound = sound;
})();
