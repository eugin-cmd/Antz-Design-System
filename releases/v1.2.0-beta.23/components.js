/* ==========================================================================
   Antz Design System · components.js (optional)
   Behaviour for components that need it. No dependencies. Load it after
   components.css with <script src=".../components.js" defer></script>.
   Without it every component still works; motion simply falls back to the
   instant CSS states. All timing comes from the motion tokens, so reduced
   motion (which sets the duration tokens to 0) turns the motion off.

     Tabs and segmented controls  one indicator glides to the selected item
     Animal card                  compact ⇄ expanded with an eased resize
     Side sheets (1.2)            open/close work drawers and floating sheets
     Navigation drawer (1.2)      open/close from the hamburger, module tabs,
                                  Escape, focus return; the tone fades
     Phone home (1.2)             folding header, back to top, module sheet
                                  grid/list, filtering a sheet by search
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  function token(name, fallback) { var v = getComputedStyle(doc.documentElement).getPropertyValue(name).trim(); return v || fallback; }
  function ms(v) { return v.indexOf('ms') > -1 ? parseFloat(v) : parseFloat(v) * 1000; }
  function reducedMotion() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }

  /* ── Tabs and segmented controls: a sliding indicator ──────────────────
     Works for .segmented (all variants) and the docs' .page-tabs. The group
     gets .has-indicator, which hides the per-item highlight; a single
     .tab-indicator moves to the selected item (aria-selected or
     aria-pressed) and settles with an elastic overshoot (--ease-elastic over
     --duration-slower, set in components.css). */
  var TABS = '.segmented, .page-tabs';
  function selectedIn(g) {
    for (var i = 0; i < g.children.length; i++) {
      var c = g.children[i];
      if (c.getAttribute('aria-selected') === 'true' || c.getAttribute('aria-pressed') === 'true') return c;
    }
    return null;
  }
  function place(g, instant) {
    var ind = g._antzIndicator, b = selectedIn(g);
    if (!ind) return;
    if (!b || !b.offsetWidth) { ind.style.opacity = '0'; return; }
    ind.style.opacity = '';
    if (instant) ind.classList.add('is-instant');
    g.style.setProperty('--ind-x', b.offsetLeft + 'px');
    g.style.setProperty('--ind-y', b.offsetTop + 'px');
    g.style.setProperty('--ind-w', b.offsetWidth + 'px');
    g.style.setProperty('--ind-h', b.offsetHeight + 'px');
    if (instant) { void ind.offsetWidth; ind.classList.remove('is-instant'); }
  }
  function initTabs(g) {
    if (g._antzIndicator || g.dataset.indicator === 'off') return;
    var ind = doc.createElement('span');
    ind.className = 'tab-indicator'; ind.setAttribute('aria-hidden', 'true');
    g.appendChild(ind); g._antzIndicator = ind; g.classList.add('has-indicator');
    place(g, true);
    new MutationObserver(function () { place(g, false); }).observe(g, { subtree: true, attributes: true, attributeFilter: ['aria-selected', 'aria-pressed'] });
    if ('ResizeObserver' in window) new ResizeObserver(function () { place(g, true); }).observe(g);
  }
  function scan(root) {
    if (root.matches && root.matches(TABS)) initTabs(root);
    if (root.querySelectorAll) Array.prototype.forEach.call(root.querySelectorAll(TABS), initTabs);
  }

  /* ── Animal card: compact ⇄ expanded ───────────────────────────────────
     The real photo animates its width and height and the card its height on
     --ease-elastic over --duration-slower (a small overshoot, then settle) (the photo stays framed, never
     stretched); neighbours move with the card; the text, AAID, pills and
     footer fade in from 40% of the way. No snapshots, so no ghosting. */
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-animal-toggle]'); if (!b) return;
    var card = b.closest('.animal-card'); if (!card || card.classList.contains('is-morphing')) return;
    var next = card.dataset.state === 'expanded' ? 'compact' : 'expanded';
    var media = card.querySelector('.animal-card__media');
    var before = media ? media.getBoundingClientRect() : null, cardBefore = card.getBoundingClientRect().height;
    card.dataset.state = next;
    b.setAttribute('aria-expanded', String(next === 'expanded'));
    b.setAttribute('aria-label', next === 'expanded' ? 'Show less' : 'Show more');
    var use = b.querySelector('use'); if (use) use.setAttribute('href', next === 'expanded' ? '#i-minimize' : '#i-maximize');
    if (reducedMotion() || !media || !media.animate) return;
    var dur = ms(token('--duration-slower', '500ms')), ease = token('--ease-elastic', 'cubic-bezier(.34, 1.56, .64, 1)'), easeOut = token('--ease-out', 'ease-out'), rise = token('--space-1-5', '6px');
    if (!(dur > 0)) return;   // a zero duration token means no motion
    var after = media.getBoundingClientRect(), cardAfter = card.getBoundingClientRect().height;
    card.classList.add('is-morphing');
    var grow = media.animate([{ width: before.width + 'px', height: before.height + 'px' }, { width: after.width + 'px', height: after.height + 'px' }], { duration: dur, easing: ease });
    card.animate([{ height: cardBefore + 'px' }, { height: cardAfter + 'px' }], { duration: dur, easing: ease });
    Array.prototype.forEach.call(card.querySelectorAll('.animal-card__body, .animal-card__foot, .animal-card__overlay'), function (el) {
      if (!el.getClientRects().length) return;
      el.animate([{ opacity: 0, transform: 'translateY(' + rise + ')' }, { opacity: 1, transform: 'none' }],
        { duration: dur * 0.6, delay: dur * 0.4, easing: easeOut, fill: 'backwards' });   // text starts at 40% of the photo's move
    });
    function done() { card.classList.remove('is-morphing'); }
    grow.onfinish = done; grow.oncancel = done;
  });

  /* ── Start, and pick up components added later (cloned templates) ───── */
  function start() {
    scan(doc);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) { Array.prototype.forEach.call(m.addedNodes, function (n) { if (n.nodeType === 1 && !(n.classList && n.classList.contains('tab-indicator'))) scan(n); }); });
    }).observe(doc.documentElement, { childList: true, subtree: true });
  }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', start); else start();
  window.AntzComponents = { refresh: function (root) { scan(root || doc); } };
})();

/* ── Navigation drawer (1.2) ───────────────────────────────────────────────
   Markup: a trigger with data-navdrawer-open="<drawer id>", an
   <aside class="navdrawer" id="<drawer id>" hidden>, and (optional) a
   .drawer-backdrop with data-navdrawer-backdrop="<drawer id>" hidden.
   Rail tabs (role="tab", aria-controls → a .navdrawer__menu, data-tone) switch
   the menu and the drawer's tone; the tone colours fade (CSS @property). */
(function () {
  'use strict';
  var doc = document, lastTrigger = null;
  function backdropFor(d) { return doc.querySelector('[data-navdrawer-backdrop="' + d.id + '"]'); }
  function open(d, trigger) {
    lastTrigger = trigger || doc.activeElement;
    d.hidden = false; d.classList.remove('is-leaving');
    var b = backdropFor(d); if (b) b.hidden = false;
    doc.querySelectorAll('[data-navdrawer-open="' + d.id + '"]').forEach(function (t) { t.setAttribute('aria-expanded', 'true'); });
    var focus = d.querySelector('.navdrawer__tab[aria-selected="true"]') || d.querySelector('button, a, input');
    if (focus) focus.focus();
  }
  function close(d) {
    if (d.hidden) return;
    var finish = function () { d.hidden = true; d.classList.remove('is-leaving'); var b = backdropFor(d); if (b) b.hidden = true; };
    doc.querySelectorAll('[data-navdrawer-open="' + d.id + '"]').forEach(function (t) { t.setAttribute('aria-expanded', 'false'); });
    d.classList.add('is-leaving'); var dur = parseFloat(getComputedStyle(d).animationDuration) || 0;
    if (dur > 0) setTimeout(finish, dur * 1000); else finish();
    if (lastTrigger && lastTrigger.focus) lastTrigger.focus();
  }
  function select(tab) {
    var d = tab.closest('.navdrawer'); if (!d) return;
    d.querySelectorAll('.navdrawer__tab').forEach(function (t) {
      var on = t === tab;
      t.setAttribute('aria-selected', on ? 'true' : 'false'); t.tabIndex = on ? 0 : -1;
      var m = t.getAttribute('aria-controls') && doc.getElementById(t.getAttribute('aria-controls'));
      if (m) m.hidden = !on;
    });
    if (tab.dataset.tone) d.dataset.tone = tab.dataset.tone;
    var rail = tab.closest('.navdrawer__rail'); if (rail) place(rail, false);
  }
  // Sliding notch: the selected tab travels (elastic) instead of jumping
  function place(rail, instant) {
    var sel = rail.querySelector('.navdrawer__tab[aria-selected="true"]'); if (!sel || !rail.offsetHeight) return;
    if (instant) rail.classList.add('is-instant');
    rail.style.setProperty('--nd-y', sel.offsetTop + 'px');
    rail.style.setProperty('--nd-h', sel.offsetHeight + 'px');
    rail.style.setProperty('--nd-total', rail.scrollHeight + 'px');
    if (instant) requestAnimationFrame(function () { requestAnimationFrame(function () { rail.classList.remove('is-instant'); }); });
  }
  function initRail(rail) {
    if (rail.classList.contains('has-notch')) return;
    ['above', 'notch', 'below'].forEach(function (k) {
      var el = doc.createElement('span'); el.setAttribute('aria-hidden', 'true');
      el.className = k === 'notch' ? 'navdrawer__notch' : 'navdrawer__fill navdrawer__fill--' + k;
      rail.appendChild(el);
    });
    rail.classList.add('has-notch'); place(rail, true);
    // Re-place without animation when the rail is shown or resized (overlay drawers start hidden)
    if (window.ResizeObserver) new ResizeObserver(function () { place(rail, true); }).observe(rail);
  }
  function initAll() { doc.querySelectorAll('.navdrawer__rail').forEach(initRail); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', initAll); else initAll();
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-navdrawer-open]');
    if (t) { var d = doc.getElementById(t.getAttribute('data-navdrawer-open')); if (d) { if (d.hidden) open(d, t); else close(d); } return; }
    var c = e.target.closest('[data-navdrawer-close]');
    if (c) { var d2 = c.closest('.navdrawer'); if (d2) close(d2); return; }
    var bd = e.target.closest('[data-navdrawer-backdrop]');
    if (bd) { var d3 = doc.getElementById(bd.getAttribute('data-navdrawer-backdrop')); if (d3) close(d3); return; }
    var tab = e.target.closest('.navdrawer__tab'); if (tab) select(tab);
  });
  doc.addEventListener('keydown', function (e) {
    var d = e.target.closest && e.target.closest('.navdrawer');
    if (e.key === 'Escape') { var open1 = d || doc.querySelector('.navdrawer:not([hidden])'); if (open1 && !open1.hasAttribute('data-navdrawer-static')) close(open1); return; }
    var tab = e.target.closest && e.target.closest('.navdrawer__tab');
    if (tab && (e.key === 'ArrowDown' || e.key === 'ArrowUp' || e.key === 'Home' || e.key === 'End')) {
      var tabs = Array.prototype.slice.call(tab.parentNode.querySelectorAll('.navdrawer__tab')), i = tabs.indexOf(tab);
      var n = e.key === 'Home' ? 0 : e.key === 'End' ? tabs.length - 1 : (i + (e.key === 'ArrowDown' ? 1 : -1) + tabs.length) % tabs.length;
      e.preventDefault(); select(tabs[n]); tabs[n].focus();
    }
  });
})();

/* ── Side sheets (1.2): the work drawer and its floating variant ─────────────
   A trigger with data-drawer-open="<id>" opens <aside class="drawer" id hidden>;
   data-drawer-close inside it, its backdrop ([data-drawer-backdrop="<id>"])
   and Escape close it. Focus moves into the sheet and back to the trigger. */
(function () {
  'use strict';
  var doc = document, last = null;
  function bd(d) { return doc.querySelector('[data-drawer-backdrop="' + d.id + '"]'); }
  function open(d, t) { last = t; d.hidden = false; d.classList.remove('is-leaving'); var b = bd(d); if (b) b.hidden = false; if (t) t.setAttribute('aria-expanded', 'true'); var f = d.querySelector('[data-drawer-close], button, a, input'); if (f) f.focus(); }
  function close(d) {
    if (d.hidden) return;
    var done = function () { d.hidden = true; d.classList.remove('is-leaving'); var b = bd(d); if (b) b.hidden = true; };
    d.classList.add('is-leaving'); var dur = parseFloat(getComputedStyle(d).animationDuration) || 0;
    if (dur > 0) setTimeout(done, dur * 1000); else done();
    if (last) { last.setAttribute('aria-expanded', 'false'); last.focus(); }
  }
  doc.addEventListener('click', function (e) {
    var t = e.target.closest('[data-drawer-open]');
    if (t) { var d = doc.getElementById(t.getAttribute('data-drawer-open')); if (d) open(d, t); return; }
    var c = e.target.closest('[data-drawer-close]'); if (c) { var d2 = c.closest('.drawer'); if (d2) close(d2); return; }
    var b = e.target.closest('[data-drawer-backdrop]'); if (b) { var d3 = doc.getElementById(b.getAttribute('data-drawer-backdrop')); if (d3) close(d3); }
  });
  doc.addEventListener('keydown', function (e) { if (e.key !== 'Escape') return; var d = doc.querySelector('.drawer:not([hidden]):not(.drawer--inline)'); if (d) close(d); });
})();

/* ── Edit board (1.2): a button with data-board-edit="<board id>" toggles
   .is-editing on the board, which shows each widget's remove badge. ───────── */
(function () {
  'use strict';
  document.addEventListener('click', function (e) {
    var t = e.target.closest('[data-board-edit]'); if (!t) return;
    var b = document.getElementById(t.getAttribute('data-board-edit')); if (!b) return;
    var on = b.classList.toggle('is-editing'); t.setAttribute('aria-pressed', on ? 'true' : 'false');
  });
})();

/* ── Animated icons (1.2): play once, replay on demand ─────────────────────────
   ANTZ Line animated icons play once (2.8s) and hold their final frame, so nothing
   loops (WCAG 2.2.2). Put data-icon-replay on the icon or on its control (a tile,
   a nav item, a button) and the icon replays on hover, keyboard focus or tap.
   window.AntzIcons.replay(el) replays every icon animation inside el. Reduced
   motion: there is nothing to replay (the icons show their final frame). */
(function () {
  'use strict';
  var doc = document;
  function replay(el) {
    if (!el || !el.getAnimations) return;
    el.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); a.play(); });
  }
  function host(t) { return t && t.closest ? t.closest('[data-icon-replay]') : null; }
  doc.addEventListener('mouseover', function (e) { var h = host(e.target); if (h && !h.contains(e.relatedTarget)) replay(h); });
  doc.addEventListener('focusin', function (e) { var h = host(e.target); if (h && !h.contains(e.relatedTarget)) replay(h); });
  doc.addEventListener('click', function (e) { var h = host(e.target); if (h) replay(h); });
  window.AntzIcons = { replay: replay };
})();

/* ── Module homes and the widget board (1.2, DD-005) ─────────────────────────
   Popovers: a trigger with data-popover="<id>" toggles <div class="popover" id hidden>.
   Outside click and Escape close it; focus returns to the trigger.
   Dialogs: data-dialog-open="<id>" shows <div class="dialog-backdrop" id hidden>;
   data-dialog-close, a click on the backdrop itself, or Escape close it. Focus stays inside while open.
   data-dialog-required on the backdrop: only its data-dialog-close button closes it (acknowledgements).
   Pickers: .picker__opt marks the chosen option (aria-selected) and closes its popover.
            An option's data-icon also swaps the trigger's [data-pick-icon] (the sort menu).
   Choices: role="radio" chips in a group (.filter-panel fieldset) are single choice.
   Board: .widget__remove hides a widget while editing; data-board-undo="<board id>" brings them back.
   Gallery: data-gallery-pick shows step 2 (style and size); data-gallery-back returns.
   Modules dialog: data-module-pick="<name>" selects a module and names it in the detail pane.
   Module panel: data-modnav-fold folds .modnav to icons.
   Toggles: data-toggle="<id>" shows or hides a panel in place (menu search and filters).
   Pins: .module-tile__pin toggles aria-pressed and its label (Pin / Unpin). */
(function () {
  'use strict';
  var doc = document, openPop = null, popTrigger = null, lastDialogTrigger = null;
  function closePop(focus) {
    if (!openPop) return;
    openPop.hidden = true;
    if (popTrigger) { popTrigger.setAttribute('aria-expanded', 'false'); if (focus) popTrigger.focus(); }
    openPop = null; popTrigger = null;
  }
  // Screens are cloned into several device frames, so ids repeat: look in the clicked frame first
  // Keep an open popover inside its screen: inside a .shell (a device frame or the app) or else the window.
  // Caps the width, then shifts it sideways with --pop-shift. Frames are scaled, so work in the frame's own pixels.
  function fitPop(p) {
    p.style.removeProperty('--pop-shift'); p.style.removeProperty('max-width'); p.style.animation = 'none';
    var host = p.closest('.shell'), b = host ? host.getBoundingClientRect() : { left: 0, right: window.innerWidth, width: window.innerWidth };
    var s = host && host.offsetWidth ? b.width / host.offsetWidth : 1;
    var m = (parseFloat(getComputedStyle(doc.documentElement).getPropertyValue('--space-4')) || 16) * s, r = p.getBoundingClientRect();
    if (r.width > b.width - 2 * m) { p.style.maxWidth = ((b.width - 2 * m) / s) + 'px'; r = p.getBoundingClientRect(); }
    var shift = 0; if (r.right > b.right - m) shift = b.right - m - r.right; if (r.left + shift < b.left + m) shift = b.left + m - r.left;
    if (shift) p.style.setProperty('--pop-shift', (shift / s) + 'px');
    p.style.animation = '';
  }
  function byId(el, id) { var scope = el.closest('.shell-host'); return (scope && scope.querySelector('#' + CSS.escape(id))) || doc.getElementById(id); }
  function openDialog(d, t) {
    lastDialogTrigger = t; d.hidden = false;
    var f = d.querySelector('[data-dialog-close], input, button'); if (f) f.focus();
  }
  function closeDialog(d) { if (!d || d.hidden) return; d.hidden = true; if (lastDialogTrigger) lastDialogTrigger.focus(); }
  doc.addEventListener('click', function (e) {
    var t;
    if ((t = e.target.closest('[data-popover]'))) {
      var p = byId(t, t.getAttribute('data-popover')); if (!p) return;
      var was = openPop === p; closePop(false);
      // Opened from the keyboard (e.detail is 0): move focus in so people can type straight away.
      // Opened by pointer: leave the search field at rest; it takes focus when tapped.
      if (!was) { p.hidden = false; fitPop(p); openPop = p; popTrigger = t; t.setAttribute('aria-expanded', 'true'); if (e.detail === 0) { var f = p.querySelector('input, [aria-selected="true"], button'); if (f) f.focus({ preventScroll: true }); } }
      return;
    }
    if (openPop && !openPop.contains(e.target)) closePop(false);
    if ((t = e.target.closest('.picker__opt'))) {
      var list = t.closest('.picker__list'); if (list) list.querySelectorAll('.picker__opt').forEach(function (o) { o.setAttribute('aria-selected', String(o === t)); });
      var pop = t.closest('.popover'); if (pop && pop === openPop) { var label = popTrigger && popTrigger.querySelector('[data-pick-label]'); if (label) label.textContent = t.dataset.label || t.firstChild.textContent.trim(); var pic = popTrigger && popTrigger.querySelector('[data-pick-icon] use'); if (pic && t.dataset.icon) pic.setAttribute('href', '#i-' + t.dataset.icon); closePop(true); }
      return;
    }
    if ((t = e.target.closest('[role="radio"]'))) {
      var g = t.closest('[role="radiogroup"], fieldset'); if (g) g.querySelectorAll('[role="radio"]').forEach(function (r) { r.setAttribute('aria-checked', String(r === t)); });
      return;
    }
    if ((t = e.target.closest('[data-dialog-open]'))) { var d = byId(t, t.getAttribute('data-dialog-open')); if (d) openDialog(d, t); return; }
    if ((t = e.target.closest('[data-dialog-close]'))) { closeDialog(t.closest('.dialog-backdrop')); return; }
    if (e.target.classList && e.target.classList.contains('dialog-backdrop') && e.target.id && !e.target.hasAttribute('data-dialog-required')) { closeDialog(e.target); return; }
    if ((t = e.target.closest('.widget__remove'))) {
      var w = t.closest('.widget, .board > *'); if (w) { w.hidden = true; w.setAttribute('data-removed', ''); }
      return;
    }
    if ((t = e.target.closest('[data-board-undo]'))) {
      var b = byId(t, t.getAttribute('data-board-undo')); if (b) b.querySelectorAll('[data-removed]').forEach(function (x) { x.hidden = false; x.removeAttribute('data-removed'); });
      return;
    }
    if ((t = e.target.closest('[data-gallery-pick]'))) {
      var gal = t.closest('[data-gallery]'); if (!gal) return;
      gal.querySelector('[data-step="1"]').hidden = true; gal.querySelector('[data-step="2"]').hidden = false;
      var name = gal.querySelector('[data-gallery-name]'); if (name) name.textContent = t.getAttribute('data-gallery-pick');
      var back = gal.querySelector('[data-gallery-back]'); if (back) back.focus();
      return;
    }
    if ((t = e.target.closest('[data-gallery-back]'))) {
      var gal2 = t.closest('[data-gallery]'); if (!gal2) return;
      gal2.querySelector('[data-step="2"]').hidden = true; gal2.querySelector('[data-step="1"]').hidden = false;
      return;
    }
    if ((t = e.target.closest('[data-module-pick]'))) {
      var md = t.closest('.modules-dialog'); if (!md) return;
      md.querySelectorAll('[data-module-pick]').forEach(function (m) { m.setAttribute('aria-current', String(m === t)); });
      var nm = md.querySelector('[data-module-name]'); if (nm) nm.textContent = t.getAttribute('data-module-pick');
      return;
    }
    if ((t = e.target.closest('[role="tab"][aria-controls]')) && t.closest('.dialog__tabs, [data-tabs]')) {
      // Tabs inside a dialog, or any [data-tabs] group, switch their panels
      t.closest('.dialog__tabs, [data-tabs]').querySelectorAll('[role="tab"]').forEach(function (x) {
        var on = x === t; x.setAttribute('aria-selected', String(on));
        var panel = byId(x, x.getAttribute('aria-controls')); if (panel) panel.hidden = !on;
      });
      return;
    }
    if ((t = e.target.closest('[data-toast]'))) {
      // A short toast, e.g. "New lab request · opens in the ANTZ app"
      var host = t.closest('.shell-host, .shell') || doc.body, old = host.querySelector('.toast-anchor'); if (old) old.remove();
      var wrap = doc.createElement('div'); wrap.className = 'toast-anchor'; wrap.setAttribute('role', 'status');
      wrap.innerHTML = '<span class="toast"></span>'; wrap.firstChild.textContent = t.getAttribute('data-toast');
      host.appendChild(wrap); setTimeout(function () { wrap.remove(); }, 2600);
      return;
    }
    if ((t = e.target.closest('.module-tile__pin'))) {
      var pinned = t.getAttribute('aria-pressed') !== 'true'; t.setAttribute('aria-pressed', String(pinned));
      var nm2 = (t.getAttribute('aria-label') || '').replace(/^(Pin|Unpin) /, ''); t.setAttribute('aria-label', (pinned ? 'Unpin ' : 'Pin ') + nm2);
      return;
    }
    if ((t = e.target.closest('[data-toggle]'))) {
      // Show or hide a panel in place (menu search, filters); the trigger reflects it in aria-expanded
      var target = byId(t, t.getAttribute('data-toggle')); if (!target) return;
      target.hidden = !target.hidden;
      var scope = t.closest('.popover') || doc;
      scope.querySelectorAll('[data-toggle="' + t.getAttribute('data-toggle') + '"]').forEach(function (x) { if (x.hasAttribute('aria-expanded')) x.setAttribute('aria-expanded', String(!target.hidden)); });
      if (!target.hidden) { var f = target.querySelector('input, [aria-checked="true"], button'); if (f) f.focus({ preventScroll: true }); }
      return;
    }
    if ((t = e.target.closest('[data-modnav-fold]'))) {
      var nav = t.closest('.modnav'); if (!nav) return;
      var folded = nav.classList.toggle('is-folded'); t.setAttribute('aria-expanded', String(!folded)); t.setAttribute('aria-label', folded ? 'Expand the side panel' : 'Fold the side panel');
      // the fold icon points the way the panel will go (only the system's two panel icons are swapped)
      var use = t.querySelector('use'); if (use && /^#i-panel-(close|open)$/.test(use.getAttribute('href') || '')) use.setAttribute('href', folded ? '#i-panel-open' : '#i-panel-close');
    }
  });
  // Modal dialogs keep focus inside while open (Tab and Shift+Tab wrap)
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function trap(e) {
    var d = doc.querySelector('.dialog-backdrop[id]:not([hidden])'); if (!d) return;
    var box = d.querySelector('[role="dialog"]') || d;
    var items = Array.prototype.filter.call(box.querySelectorAll(FOCUSABLE), function (el) { return el.offsetParent !== null || el === doc.activeElement; });
    if (!items.length) return;
    var first = items[0], last = items[items.length - 1];
    if (!box.contains(doc.activeElement)) { e.preventDefault(); first.focus(); return; }
    if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  }
  doc.addEventListener('keydown', function (e) {
    if (e.key === 'Tab') { trap(e); return; }
    if (e.key !== 'Escape') return;
    if (openPop) { closePop(true); return; }
    var d = (lastDialogTrigger && lastDialogTrigger.closest('.shell-host') || doc).querySelector('.dialog-backdrop[id]:not([hidden])') || doc.querySelector('.dialog-backdrop[id]:not([hidden])'); if (d && !d.hasAttribute('data-dialog-required')) closeDialog(d); /* an acknowledgement only closes from its button */
  });

  /* Tables (DD-006): sortable headings and row selection */
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('.table__sort'); if (!b) return;
    var th = b.closest('th'), table = th.closest('table'), body = table.tBodies[0];
    var col = Array.prototype.indexOf.call(th.parentNode.children, th);
    var dir = th.getAttribute('aria-sort') === 'descending' ? 'ascending' : 'descending';
    table.querySelectorAll('thead th[aria-sort]').forEach(function (x) { x.removeAttribute('aria-sort'); });
    th.setAttribute('aria-sort', dir);
    var key = function (tr) { var c = tr.children[col]; var v = c && (c.getAttribute('data-value') || c.textContent.trim()); var n = parseFloat(String(v).replace(/[^\d.-]/g, '')); return isNaN(n) || /[a-z]/i.test(v) && !c.hasAttribute('data-value') ? String(v).toLowerCase() : n; };
    Array.prototype.slice.call(body.rows).sort(function (a, c) { var x = key(a), y = key(c); var r = x < y ? -1 : x > y ? 1 : 0; return dir === 'ascending' ? r : -r; })
      .forEach(function (tr) { body.appendChild(tr); });
  });
  doc.addEventListener('change', function (e) {
    var t = e.target; if (!t.matches || !t.matches('.table--select input[type="checkbox"]')) return;
    var table = t.closest('table'), rows = table.querySelectorAll('tbody input[type="checkbox"]'), all = table.querySelector('thead input[type="checkbox"]');
    if (t === all) rows.forEach(function (r) { r.checked = all.checked; });
    var n = Array.prototype.filter.call(rows, function (r) { return r.checked; }).length;
    if (all) { all.checked = n === rows.length && n > 0; all.indeterminate = n > 0 && n < rows.length; }
    var wrap = table.closest('.table-wrap'), bar = wrap && wrap.previousElementSibling;
    if (bar && bar.classList.contains('table-bulk')) { bar.hidden = n === 0; var c = bar.querySelector('[data-selected-count]'); if (c) c.textContent = n + ' selected'; }
  });
  /* Wide tables with a pinned first column: mark the wrap once it scrolls, so the column shows its edge */
  doc.addEventListener('scroll', function (e) {
    var w = e.target; if (!w.classList || !w.classList.contains('table-wrap') || !w.querySelector('.table--pinned')) return;
    w.classList.toggle('is-scrolled', w.scrollLeft > 0);
  }, true);
})();

/* ── Phone home (1.2, DD-011) ───────────────────────────────────────────────
   [data-home-head]        the header folds its greeting once the page scrolls
   [data-to-top]           "Top" over the dock: shown after one screen, scrolls back up
   [data-launcher-view]    grid or list in the module sheet (aria-controls = the .launcher)
   input[data-filter="id"] hides [data-filter-item]s that don't match, and any
                           [data-filter-group] left empty; shows [data-filter-empty]
   The page scrolls the window, or the nearest scrolling box (a phone frame in the docs).
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  function scroller(el) {
    for (var p = el.parentElement; p && p !== doc.body; p = p.parentElement) {
      var o = getComputedStyle(p).overflowY;
      if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight) return p;
    }
    return window;
  }
  function top(s) { return s === window ? window.scrollY : s.scrollTop; }
  function height(s) { return s === window ? window.innerHeight : s.clientHeight; }
  function update(s) {
    var scope = s === window ? doc : s;
    scope.querySelectorAll('[data-home-head]').forEach(function (h) { if (scroller(h) === s) h.classList.toggle('is-folded', top(s) > 24); });
    scope.querySelectorAll('[data-to-top]').forEach(function (b) { if (scroller(b) === s) b.hidden = top(s) < height(s) * 0.8; });
  }
  doc.addEventListener('scroll', function (e) { update(e.target === doc ? window : e.target); }, true);
  doc.addEventListener('click', function (e) {
    var t = e.target.closest && e.target.closest('[data-to-top]');
    if (t) {
      var s = scroller(t), smooth = !(window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches);
      (s === window ? window : s).scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' });
      var head = (s === window ? doc : s).querySelector('[data-home-head] input, [data-home-head] a, [data-home-head] button'); if (head) head.focus({ preventScroll: true });
      return;
    }
    var v = e.target.closest && e.target.closest('[data-launcher-view]');
    if (v) {
      var l = doc.getElementById(v.getAttribute('aria-controls')); if (!l) return;
      l.classList.toggle('launcher--list', v.getAttribute('data-launcher-view') === 'list');
      v.parentElement.querySelectorAll('[data-launcher-view]').forEach(function (b) { b.setAttribute('aria-pressed', String(b === v)); });
    }
  });
  doc.addEventListener('input', function (e) {
    var i = e.target; if (!i.matches || !i.matches('input[data-filter]')) return;
    var box = doc.getElementById(i.getAttribute('data-filter')); if (!box) return;
    var q = i.value.trim().toLowerCase(), shown = 0;
    box.querySelectorAll('[data-filter-item]').forEach(function (it) { var ok = !q || it.textContent.toLowerCase().indexOf(q) > -1; it.hidden = !ok; if (ok) shown++; });
    box.querySelectorAll('[data-filter-group]').forEach(function (g) { g.hidden = !g.querySelector('[data-filter-item]:not([hidden])'); });
    var empty = box.querySelector('[data-filter-empty]') || (box.parentElement && box.parentElement.querySelector('[data-filter-empty]')); if (empty) empty.hidden = shown > 0;
  });
})();

/* ── Lab parts (1.2) ────────────────────────────────────────────────────────────
   [data-qty]                 − and + buttons (data-step="-1|1") change the <output>; never below 0
   [data-select="list id"]    on a .selection-bar: counts the list's checked boxes, says "N selected",
                              and disables the bar's action at 0
   [data-move="up|down"]      moves its .reorder-row within the list, and keeps focus on the button
   .swipe                     drag the .swipe__row sideways to show the actions; tap elsewhere to close
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-qty] [data-step]');
    if (b) {
      var out = b.closest('[data-qty]').querySelector('output');
      out.value = String(Math.max(0, (parseInt(out.value, 10) || 0) + parseInt(b.getAttribute('data-step'), 10)));
      return;
    }
    var m = e.target.closest && e.target.closest('[data-move]');
    if (m) {
      var row = m.closest('.reorder-row') || m.closest('li'), up = m.getAttribute('data-move') === 'up';
      var item = row.closest('li') || row, sib = up ? item.previousElementSibling : item.nextElementSibling;
      if (sib) { item.parentNode.insertBefore(item, up ? sib : sib.nextElementSibling); m.focus(); }
      return;
    }
    if (justDragged) { justDragged = false; return; } // the click that ends a drag is not a tap outside
    doc.querySelectorAll('.swipe.is-open').forEach(function (s) { if (!s.contains(e.target)) close(s); });
  });
  function count(bar) {
    var list = doc.getElementById(bar.getAttribute('data-select')); if (!list) return;
    var n = list.querySelectorAll('input[type="checkbox"]:checked').length;
    var c = bar.querySelector('[data-select-count]'); if (c) c.textContent = n + ' selected';
    var go = bar.querySelector('[data-select-go]'); if (go) go.disabled = n === 0;
  }
  doc.addEventListener('change', function (e) {
    if (!e.target.matches || !e.target.matches('input[type="checkbox"]')) return;
    doc.querySelectorAll('.selection-bar[data-select]').forEach(function (bar) { var l = doc.getElementById(bar.getAttribute('data-select')); if (l && l.contains(e.target)) count(bar); });
  });
  function init() { doc.querySelectorAll('.selection-bar[data-select]').forEach(count); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
  /* End actions (left swipe) and, optionally, start actions (right swipe: .swipe__actions--start) */
  function width(s) { var a = s.querySelector('.swipe__actions:not(.swipe__actions--start)'); return a ? a.offsetWidth : 0; }
  function startWidth(s) { var a = s.querySelector('.swipe__actions--start'); return a ? a.offsetWidth : 0; }
  function offset(s) { return parseFloat(s.style.getPropertyValue('--swipe-x')) || 0; }
  function close(s) { s.classList.remove('is-open'); s.style.setProperty('--swipe-x', '0px'); }
  var drag = null, justDragged = false;
  doc.addEventListener('pointerdown', function (e) {
    justDragged = false;
    var row = e.target.closest && e.target.closest('.swipe__row'); if (!row || e.target.closest('button, a, input')) return;
    var s = row.closest('.swipe'); drag = { s: s, x0: e.clientX, start: s.classList.contains('is-open') ? offset(s) : 0, moved: false };
  });
  doc.addEventListener('pointermove', function (e) {
    if (!drag) return; var dx = e.clientX - drag.x0; if (Math.abs(dx) > 4) { drag.moved = true; drag.s.classList.add('is-dragging'); }
    if (drag.moved) drag.s.style.setProperty('--swipe-x', Math.min(startWidth(drag.s), Math.max(-width(drag.s), drag.start + dx)) + 'px');
  });
  doc.addEventListener('pointerup', function (e) {
    if (!drag) return; var s = drag.s; s.classList.remove('is-dragging');
    var x = drag.start + (e.clientX - drag.x0), to = 0;
    if (!drag.moved) to = s.classList.contains('is-open') ? offset(s) : 0;
    else if (x < -width(s) / 2 && width(s)) to = -width(s);
    else if (x > startWidth(s) / 2 && startWidth(s)) to = startWidth(s);
    s.classList.toggle('is-open', to !== 0); s.style.setProperty('--swipe-x', to + 'px'); justDragged = drag.moved; drag = null;
  });
})();

/* ── Announcements (1.2, DD-013) ───────────────────────────────────────────────
   .carousel                  the counter ("2 / 6") and dots follow the scroll; the arrows move one slide
   .pick-group [data-select-all]  ticks or clears every box in its group; the summary counts what is ticked
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  function slides(c) { return c.querySelector('.carousel__track').children; }
  function index(c) { var t = c.querySelector('.carousel__track'); var w = t.children[0] ? t.children[0].offsetWidth : 1; return Math.round(t.scrollLeft / Math.max(1, w)); }
  function sync(c) {
    var n = slides(c).length, i = Math.min(n - 1, index(c));
    var cnt = c.querySelector('.carousel__count'); if (cnt) cnt.textContent = (i + 1) + ' / ' + n;
    c.querySelectorAll('.dots i').forEach(function (d, k) { d.classList.toggle('is-on', k === i); });
  }
  doc.addEventListener('scroll', function (e) { var t = e.target; if (t.classList && t.classList.contains('carousel__track')) sync(t.closest('.carousel')); }, true);
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.carousel__prev, .carousel__next');
    if (b) {
      var c = b.closest('.carousel'), t = c.querySelector('.carousel__track'), w = t.children[0] ? t.children[0].offsetWidth : 0;
      var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
      t.scrollBy({ left: b.classList.contains('carousel__next') ? w : -w, behavior: reduce ? 'auto' : 'smooth' });
      return;
    }
    var a = e.target.closest && e.target.closest('.pick-group [data-select-all]');
    if (a) {
      var g = a.closest('.pick-group'), boxes = g.querySelectorAll('.pick-group__body input[type="checkbox"]');
      var all = Array.prototype.every.call(boxes, function (x) { return x.checked; });
      boxes.forEach(function (x) { x.checked = !all; });
      a.setAttribute('aria-pressed', String(!all)); count(g);
      boxes[0] && boxes[0].dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  function count(g) {
    var n = g.querySelectorAll('.pick-group__body input[type="checkbox"]:checked').length, s = g.querySelector('summary small');
    if (s) s.textContent = n ? n + ' selected' : '';
  }
  doc.addEventListener('change', function (e) { var g = e.target.closest && e.target.closest('.pick-group'); if (g) count(g); });
  function init() { doc.querySelectorAll('.carousel').forEach(sync); doc.querySelectorAll('.pick-group').forEach(count); }
  if (doc.readyState === 'loading') doc.addEventListener('DOMContentLoaded', init); else init();
})();

/* ── Treatments (1.2, DD-015) ──────────────────────────────────────────────────
   .from-now[data-base="YYYY-MM-DD"]  the number and the pressed unit (data-unit="days|weeks|months")
                                      give the date in its <output>
   .dose-calc                          the weight input (data-weight) gives each <output data-rate="10"
                                      data-unit="ml">; no weight marks the card missing and says so
   ========================================================================== */
(function () {
  'use strict';
  var doc = document;
  function fmt(d) { return d.toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' }); }
  function fromNow(f) {
    var base = new Date((f.getAttribute('data-base') || '') + 'T00:00:00'); if (isNaN(base)) base = new Date();
    var n = parseInt((f.querySelector('input[type="number"]') || {}).value, 10) || 0;
    var u = f.querySelector('[data-unit][aria-pressed="true"]'); u = u ? u.getAttribute('data-unit') : 'days';
    var d = new Date(base); if (u === 'months') d.setMonth(d.getMonth() + n); else d.setDate(d.getDate() + n * (u === 'weeks' ? 7 : 1));
    var o = f.querySelector('output'); if (o) o.textContent = n > 0 ? fmt(d) : 'Pick a number';
  }
  function dose(c) {
    var w = parseFloat((c.querySelector('[data-weight]') || {}).value) || 0;
    c.classList.toggle('is-missing', w <= 0);
    var m = c.querySelector('.dose-calc__missing'); if (m) m.hidden = w > 0;
    c.querySelectorAll('output[data-rate]').forEach(function (o) {
      var v = o.querySelector('[data-value]') || o;
      v.textContent = w > 0 ? (Math.round(w * parseFloat(o.getAttribute('data-rate')) * 10) / 10).toLocaleString('en-IN') + ' ' + (o.getAttribute('data-unit') || '') : '—';
    });
  }
  doc.addEventListener('input', function (e) {
    var f = e.target.closest && e.target.closest('.from-now'); if (f) fromNow(f);
    var c = e.target.closest && e.target.closest('.dose-calc'); if (c) dose(c);
  });
  doc.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('.from-now [data-unit]'); if (!b) return;
    b.parentElement.querySelectorAll('[data-unit]').forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
    fromNow(b.closest('.from-now'));
  });
})();

/* Note editor (DD-019): bold, italic and lists on the note's text. Buttons carry data-note-cmd and show their state. */
(function () {
  if (typeof document === 'undefined') return;
  function sync(ed) {
    ed.querySelectorAll('[data-note-cmd]').forEach(function (b) {
      var on = false; try { on = document.queryCommandState(b.getAttribute('data-note-cmd')); } catch (e) {}
      b.setAttribute('aria-pressed', on ? 'true' : 'false');
    });
  }
  document.addEventListener('mousedown', function (e) { if (e.target.closest && e.target.closest('[data-note-cmd]')) e.preventDefault(); });
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-note-cmd]'); if (!b) return;
    var ed = b.closest('.note-editor'); var body = ed && ed.querySelector('.note-editor__body'); if (!body) return;
    body.focus(); try { document.execCommand(b.getAttribute('data-note-cmd')); } catch (err) {}
    sync(ed);
  });
  document.addEventListener('selectionchange', function () {
    var n = document.getSelection && document.getSelection().anchorNode; var el = n && (n.nodeType === 1 ? n : n.parentElement);
    var ed = el && el.closest && el.closest('.note-editor'); if (ed) sync(ed);
  });
})();

/* Count grid and parentage share (DD-021). [data-count-grid] sums its inputs into [data-count-total] and the button's
   [data-count-label] ("Add 8 eggs"). [data-share-split] sums the % inputs; [data-share-go] is enabled only at 100%. */
(function () {
  if (typeof document === 'undefined') return;
  function num(v) { var n = parseFloat(v); return isNaN(n) ? 0 : n; }
  function grid(g) {
    var t = 0; g.querySelectorAll('input').forEach(function (i) { t += num(i.value); });
    g.querySelectorAll('[data-count-total]').forEach(function (o) { o.textContent = t; });
    var b = document.querySelector('[data-count-label="' + g.id + '"]');
    if (b) { b.textContent = 'Add ' + t + (t === 1 ? ' egg' : ' eggs'); b.disabled = t === 0; }
  }
  function share(s) {
    var t = 0; s.querySelectorAll('input[type="number"]').forEach(function (i) { t += num(i.value); });
    var o = s.querySelector('.share-split__total output');
    var left = 100 - t;
    if (o) o.textContent = 'Total ' + t + '%' + (left > 0 ? ', ' + left + '% left' : left < 0 ? ', ' + (-left) + '% too many' : '');
    s.classList.toggle('is-off', t !== 100);
    var go = s.querySelector('[data-share-go]'); if (go) go.disabled = t !== 100;
  }
  document.addEventListener('input', function (e) {
    var g = e.target.closest && e.target.closest('[data-count-grid]'); if (g) grid(g);
    var s = e.target.closest && e.target.closest('[data-share-split]'); if (s) share(s);
  });
  function init() { document.querySelectorAll('[data-count-grid]').forEach(grid); document.querySelectorAll('[data-share-split]').forEach(share); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();

/* Pedigree (DD-018). Inside a .ped:
   [data-ped-zoom="in|out|fit"]  zoom the stage (50–150%, shown in [data-ped-zoom-value]);
   [data-ped-gens="+|-"]         show more or fewer descendant generations (.ped-gen[data-gen="n"]; count in [data-ped-gens-value]);
   [data-ped-highlight="key"]    keep nodes whose data-ped-keys include key, fade the rest, and say so in .ped-showing;
   [data-ped-clear]              show everything again. */
(function () {
  if (typeof document === 'undefined') return;
  function host(el) { var c = el.closest('[data-ped-host]'); return c || el.closest('.ped'); }
  function ped(h) { return h.classList.contains('ped') ? h : h.querySelector('.ped'); }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-ped-zoom],[data-ped-gens],[data-ped-highlight],[data-ped-clear]'); if (!b) return;
    var h = host(b); if (!h) return; var p = ped(h); if (!p) return;
    if (b.hasAttribute('data-ped-zoom')) {
      var z = parseFloat(getComputedStyle(p).getPropertyValue('--ped-zoom')) || 1, a = b.getAttribute('data-ped-zoom');
      z = a === 'in' ? Math.min(1.5, z + 0.1) : a === 'out' ? Math.max(0.5, z - 0.1) : 1;
      p.style.setProperty('--ped-zoom', z.toFixed(2));
      h.querySelectorAll('[data-ped-zoom-value]').forEach(function (o) { o.textContent = Math.round(z * 100) + '%'; });
      if (a === 'fit') { var f = p.querySelector('.ped-node--focus'); if (f) f.scrollIntoView({ block: 'center', inline: 'center' }); }
    } else if (b.hasAttribute('data-ped-gens')) {
      var gens = p.querySelectorAll('.ped-gen[data-gen]'), max = gens.length, n = parseInt(p.getAttribute('data-gens') || String(max), 10);
      n = b.getAttribute('data-ped-gens') === '+' ? Math.min(max, n + 1) : Math.max(0, n - 1);
      p.setAttribute('data-gens', n);
      gens.forEach(function (g) { g.hidden = parseInt(g.getAttribute('data-gen'), 10) > n; });
      h.querySelectorAll('[data-ped-gens-value]').forEach(function (o) { o.textContent = n; });
    } else if (b.hasAttribute('data-ped-highlight')) {
      var k = b.getAttribute('data-ped-highlight'), count = 0;
      p.setAttribute('data-highlight', k);
      p.querySelectorAll('[data-ped-keys]').forEach(function (n2) { var on = (' ' + n2.getAttribute('data-ped-keys') + ' ').indexOf(' ' + k + ' ') > -1; n2.classList.toggle('is-highlight', on); if (on && n2.classList.contains('ped-node')) count++; });
      var s = h.querySelector('.ped-showing'); if (s) { s.hidden = false; var t = s.querySelector('[data-ped-showing-text]'); if (t) t.textContent = 'Showing: ' + (b.getAttribute('data-ped-label') || k) + ' · ' + count; }
    } else {
      p.removeAttribute('data-highlight'); p.querySelectorAll('.is-highlight').forEach(function (n3) { n3.classList.remove('is-highlight'); });
      var s2 = h.querySelector('.ped-showing'); if (s2) s2.hidden = true;
    }
  });
})();

/* Slider (DD-022): a .slider with one or two range inputs fills its track between the values and writes
   "value unit" (or "low – high unit") into [data-slider-value]. Two inputs never cross. */
(function () {
  if (typeof document === 'undefined') return;
  function sync(s, moved) {
    var ins = s.querySelectorAll('input[type="range"]'); if (!ins.length) return;
    var a = ins[0], b = ins[1], min = parseFloat(a.min || 0), max = parseFloat(a.max || 100), span = (max - min) || 1;
    if (b && parseFloat(a.value) > parseFloat(b.value)) { if (moved === a) a.value = b.value; else b.value = a.value; }
    var lo = b ? parseFloat(a.value) : min, hi = b ? parseFloat(b.value) : parseFloat(a.value);
    s.style.setProperty('--lo', ((lo - min) / span * 100) + '%'); s.style.setProperty('--hi', ((hi - min) / span * 100) + '%');
    var unit = s.getAttribute('data-unit') || '', out = s.querySelector('[data-slider-value]');
    if (out) out.textContent = (b ? lo + ' – ' + hi : hi) + (unit ? ' ' + unit : '');
  }
  document.addEventListener('input', function (e) { var s = e.target.closest && e.target.closest('.slider'); if (s) sync(s, e.target); });
  function init() { document.querySelectorAll('.slider').forEach(function (s) { sync(s); }); }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
