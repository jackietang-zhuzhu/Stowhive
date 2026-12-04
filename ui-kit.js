/* Stowhive UI kit: line icons, hive illustrations, small charts. No dependencies.
 * Everything returns HTML/SVG strings, colours come from CSS variables so dark mode just works. */
(function () {
  'use strict';
  var P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
    check: '<circle cx="12" cy="12" r="9"/><path d="M8 12.2l3 3 5-6"/>',
    wallet: '<path d="M3 7h16a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2z"/><path d="M3 7l12-4v4"/><circle cx="17" cy="13.5" r="1"/>',
    box: '<path d="M3 7l9-4 9 4v10l-9 4-9-4z"/><path d="M3 7l9 4 9-4M12 11v10"/>',
    bell: '<path d="M6 16v-5a6 6 0 0112 0v5l2 2H4z"/><path d="M10 21h4"/>',
    food: '<path d="M6 3v8a2 2 0 002 2v8M10 3v6M6 6h4M17 21V3c-2 1-3 4-3 7h3"/>',
    car: '<path d="M5 16v-4l2-5h10l2 5v4M3 16h18M7 19v-3M17 19v-3"/><circle cx="8" cy="13" r=".6"/><circle cx="16" cy="13" r=".6"/>',
    bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 016 0v2"/>',
    fun: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9l5 3-5 3z"/>',
    pill: '<rect x="3" y="9" width="18" height="6" rx="3" transform="rotate(-45 12 12)"/><path d="M9.5 9.5l5 5"/>',
    other: '<path d="M12 3l8 4.5v9L12 21l-8-4.5v-9z"/>',
    loop: '<path d="M4 12a8 8 0 0114-5l2 2M20 12a8 8 0 01-14 5l-2-2M20 4v5h-5M4 20v-5h5"/>',
    id: '<rect x="5" y="3" width="14" height="18" rx="2"/><circle cx="12" cy="10" r="3"/><path d="M9 16h6"/>',
    card: '<rect x="3" y="6" width="18" height="12" rx="2"/><path d="M3 10h18M7 15h4"/>',
    road: '<path d="M8 3L5 21M16 3l3 18M12 4v3M12 10v4M12 17v3"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    film: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M7 5v14M17 5v14M3 9h4M3 15h4M17 9h4M17 15h4"/>',
    music: '<path d="M9 18V6l10-2v12"/><circle cx="7" cy="18" r="2"/><circle cx="17" cy="16" r="2"/>',
    play: '<rect x="3" y="5" width="18" height="14" rx="4"/><path d="M10 9.5l5 2.5-5 2.5z"/>',
    cloud: '<path d="M7 18a4 4 0 010-8 5 5 0 019.6-1A4.5 4.5 0 0117 18z"/>',
    phone: '<rect x="7" y="3" width="10" height="18" rx="2"/><path d="M11 18h2"/>',
    plug: '<path d="M9 3v5M15 3v5M6 8h12v3a6 6 0 01-12 0zM12 17v4"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a1 1 0 011-1h4a1 1 0 011 1v2M3 13h18"/>',
    tag: '<path d="M3 12V4h8l10 10-8 8z"/><circle cx="7.5" cy="8.5" r="1"/>',
    plus: '<circle cx="12" cy="12" r="9"/><path d="M12 8v8M8 12h8"/>',
    ban: '<circle cx="12" cy="12" r="9"/><path d="M5.6 5.6l12.8 12.8"/>',
    wrench: '<path d="M15 4a4.5 4.5 0 00-4 6L4 17l3 3 7-7a4.5 4.5 0 006-4l-3 3-3-1-1-3z"/>',
    cal: '<rect x="4" y="5" width="16" height="16" rx="2"/><path d="M4 10h16M8 3v4M16 3v4"/>',
    hourglass: '<path d="M7 3h10M7 21h10M8 3v4l4 5-4 5v4M16 3v4l-4 5 4 5v4"/>',
    gift: '<rect x="4" y="9" width="16" height="11" rx="1"/><path d="M3 9h18V6H3zM12 6v14M12 6c-2-3-5-3-5-1s3 1 5 1zM12 6c2-3 5-3 5-1s-3 1-5 1z"/>',
    tack: '<path d="M9 3h6l-1 6 3 3v2H7v-2l3-3z"/><path d="M12 14v7"/>',
    pin: '<path d="M12 21s7-6 7-11a7 7 0 10-14 0c0 5 7 11 7 11z"/><circle cx="12" cy="10" r="2.5"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    leaf: '<path d="M5 19c0-9 5-14 15-14 0 10-5 15-14 15z"/><path d="M5 19c3-5 6-8 10-10"/>',
    flame: '<path d="M12 3c1 4 5 5 5 10a5 5 0 01-10 0c0-2 1-3 2-4 0 2 1 3 2 3 0-4 0-6 1-9z"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/>',
    trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13M10 11v6M14 11v6"/>',
    help: '<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 114 2c-1 .7-1.5 1.2-1.5 2.5M12 17h.01"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    flask: '<path d="M9 3h6M10 3v6l-5 9a2 2 0 002 3h10a2 2 0 002-3l-5-9V3"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
    moon: '<path d="M20 14.5A8 8 0 019.5 4 8 8 0 1020 14.5z"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0116 0"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M13.5 6.5l4 4"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/>',
    eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V6a2 2 0 012-2h9"/>',
    more: '<circle cx="5" cy="12" r="1.6"/><circle cx="12" cy="12" r="1.6"/><circle cx="19" cy="12" r="1.6"/>'
  };
  function ic(n) {
    return '<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.other) + '</svg>';
  }

  // Mood faces 1 (rough) .. 5 (great)
  var MOUTH = ['M8 16.5c1.3-2 6.7-2 8 0', 'M8.5 15.8q3.5-1.6 7 0', 'M8.5 15h7', 'M8.5 14q3.5 3 7 0', 'M8 13.5h8q-1 4.2-4 4.2t-4-4.2z'];
  function face(v) {
    v = Math.min(5, Math.max(1, Number(v) || 3));
    return '<svg class="mf mf' + v + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="9"/><circle cx="9" cy="9.8" r="1" fill="currentColor" stroke="none"/><circle cx="15" cy="9.8" r="1" fill="currentColor" stroke="none"/><path d="' + MOUTH[v - 1] + '"' + (v === 5 ? ' fill="currentColor" fill-opacity=".25"' : '') + '/></svg>';
  }

  // Empty-state illustration: hive cell + icon + a small bee
  var BEE = '<g transform="translate(70 12) rotate(12)"><ellipse cx="-5" cy="-7" rx="6" ry="4" fill="#fff" stroke="currentColor" stroke-width="1.4" opacity=".9"/><ellipse cx="5" cy="-7" rx="6" ry="4" fill="#fff" stroke="currentColor" stroke-width="1.4" opacity=".9"/><ellipse cx="0" cy="0" rx="8" ry="6" fill="#f5b83d" stroke="currentColor" stroke-width="1.4"/><path d="M-2 -5v10M3 -5v10" stroke="currentColor" stroke-width="2"/></g>';
  // The little companion in empty states follows the theme: bee (light), leaf (forest), moon (dark).
  var LEAF = '<g transform="translate(64 6) rotate(18)" style="color:var(--primary)"><path d="M0 18C0 7 7 0 18 0c0 11-7 18-18 18z" fill="var(--primary-mid)" stroke="currentColor" stroke-width="1.4"/><path d="M0 18L12 6" stroke="currentColor" stroke-width="1.2" fill="none"/></g>';
  var MOON = '<g transform="translate(64 6)" style="color:var(--primary)"><path d="M14 2a9 9 0 1 0 7 13 7.5 7.5 0 0 1-7-13z" fill="var(--primary-mid)" stroke="currentColor" stroke-width="1.4"/><circle cx="2" cy="6" r="1.1" fill="currentColor"/><circle cx="6" cy="21" r="1" fill="currentColor"/></g>';
  function art(n) {
    var th = document.documentElement.dataset.theme, acc = th === 'forest' ? LEAF : th === 'dark' ? MOON : BEE;
    return '<svg class="hv-art" viewBox="0 0 90 90" aria-hidden="true"><polygon points="45,12 73,28 73,62 45,78 17,62 17,28" fill="var(--primary-soft)" stroke="var(--primary-mid)" stroke-width="2"/>'
      + '<polygon points="45,22 64,33 64,57 45,68 26,57 26,33" fill="none" stroke="var(--primary-mid)" stroke-width="1.2" stroke-dasharray="3 3"/>'
      + '<g transform="translate(33 33) scale(1)" style="color:var(--primary)">' + ic(n).replace('class="ic"', 'class="ic" width="24" height="24"') + '</g>' + acc + '</svg>';
  }

  // Progress ring. pct 0-100, tone '', 'warn', 'over'. centre = HTML text.
  function ring(pct, tone, centre, size) {
    var r = 42, c = 2 * Math.PI * r, p = Math.max(0, Math.min(100, pct));
    return '<span class="pgr ' + (tone || '') + '" style="width:' + (size || 84) + 'px;height:' + (size || 84) + 'px"><svg viewBox="0 0 100 100"><circle class="rg-t" cx="50" cy="50" r="' + r + '"/><circle class="rg-v" cx="50" cy="50" r="' + r + '" stroke-dasharray="' + (c * p / 100).toFixed(1) + ' ' + c.toFixed(1) + '" transform="rotate(-90 50 50)"/></svg><b>' + centre + '</b></span>';
  }

  // Donut: rows = [{v, k}] where k is a palette index
  var PAL = ['#0f766e', '#f59e0b', '#6366f1', '#ec4899', '#0ea5e9', '#84cc16', '#94a3b8', '#ef4444', '#14b8a6', '#a855f7', '#f97316', '#3b82f6'];
  function donut(rows) {
    var tot = rows.reduce(function (s, r) { return s + r.v; }, 0);
    if (!tot) return '';
    var r = 36, c = 2 * Math.PI * r, off = 0;
    var seg = rows.map(function (x) {
      var len = x.v / tot * c, s = '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="' + PAL[x.k % PAL.length] + '" stroke-width="16" stroke-dasharray="' + len.toFixed(2) + ' ' + (c - len).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 50 50)"/>';
      off += len; return s;
    }).join('');
    return '<svg class="donut" viewBox="0 0 100 100" aria-hidden="true">' + seg + '</svg>';
  }

  // Pie (filled circle): rows = [{v, k}] palette index, or [{v, color}] for a fixed colour
  // Heat map: cols = array of weeks, each week = 7 values (0..1 or -1 for none)
  // Sparkline for values 1-5 (null = gap)
  // Budget plan pie. rows = [{v: limit, sp: spent, k: palette index | color}].
  // A slice's angle is its limit; the solid colour grows out from the centre as more of it is spent.
  // Slices that went over their limit get a red rim.
  function planPie(rows) {
    var tot = rows.reduce(function (s, r) { return s + r.v; }, 0);
    if (!tot) return '';
    var R = 47, a = -Math.PI / 2, out = '';
    function pt(r, g) { return (50 + r * Math.cos(g)).toFixed(2) + ' ' + (50 + r * Math.sin(g)).toFixed(2); }
    function shape(r, a0, a1, at) {
      if (a1 - a0 >= Math.PI * 2 - 1e-6) return '<circle cx="50" cy="50" r="' + r.toFixed(2) + '" ' + at + '/>';
      return '<path d="M50 50L' + pt(r, a0) + 'A' + r.toFixed(2) + ' ' + r.toFixed(2) + ' 0 ' + (a1 - a0 > Math.PI ? 1 : 0) + ' 1 ' + pt(r, a1) + 'Z" ' + at + '/>';
    }
    rows.forEach(function (x) {
      var ang = x.v / tot * Math.PI * 2, col = x.color || PAL[x.k % PAL.length], sp = Math.max(0, x.sp || 0);
      out += shape(R, a, a + ang, 'fill="' + col + '" fill-opacity="' + (x.plain ? 1 : 0.34) + '" stroke="var(--card)" stroke-width="1"');
      if (sp > 0 && !x.plain) out += shape(Math.max(5, R * Math.sqrt(Math.min(1, sp / x.v))), a, a + ang, 'fill="' + col + '" stroke="var(--card)" stroke-width="1"');
      if (sp > x.v && !x.plain) out += shape(R - 1.5, a, a + ang, 'fill="none" stroke="var(--red)" stroke-width="3" stroke-linejoin="round"');
      a += ang;
    });
    return '<svg class="pie" viewBox="0 0 100 100" aria-hidden="true">' + out + '</svg>';
  }

  // Spending donut with a label in the middle. ghost = faint placeholder with equal slices (nothing logged yet).
  // rows = [{v, k}] (k = palette index). centre = HTML text.
  function spendDonut(rows, ghost, centre) {
    var n = rows.length, tot = ghost ? n : rows.reduce(function (s, r) { return s + r.v; }, 0);
    if (!n || !tot) return '';
    var r = 36, c = 2 * Math.PI * r, off = 0, gap = n > 1 ? 1.2 : 0;
    var seg = rows.map(function (x) {
      var len = (ghost ? 1 : x.v) / tot * c, vis = Math.max(0.01, len - gap);
      var s = '<circle cx="50" cy="50" r="' + r + '" fill="none" stroke="' + PAL[x.k % PAL.length] + '" stroke-opacity="' + (ghost ? 0.28 : 1) + '" stroke-width="16" stroke-dasharray="' + vis.toFixed(2) + ' ' + (c - vis).toFixed(2) + '" stroke-dashoffset="' + (-off).toFixed(2) + '" transform="rotate(-90 50 50)"/>';
      off += len; return s;
    }).join('');
    return '<div class="sp-donut' + (ghost ? ' ghost' : '') + '"><svg viewBox="0 0 100 100" aria-hidden="true">' + seg + '</svg><b>' + centre + '</b></div>';
  }

  window.SHI = { spendDonut: spendDonut, planPie: planPie, ic: ic, face: face, art: art, ring: ring, donut: donut, pal: PAL };
  document.querySelectorAll('[data-ic]').forEach(function (el) { el.innerHTML = ic(el.getAttribute('data-ic')); });
})();

/* Smooth light/dark and language switch: theme grows as a circle, language rolls the words up like a counter. Runs before app.js handles the click. */
(function () {
  'use strict';
  var busy = false, reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var WORD = /[A-Za-z\u3400-\u9fff]/, SKIP = 'script,style,noscript,textarea,select,option,svg,.lang-btn,#splash';
  // Wrap every visible piece of text in a plain inline span, so it can slide without changing the layout
  // (position: relative + top works on inline text; transform would not). y = 0 at the top of the screen, 1 at the bottom.
  function wrapWords() {
    var list = [], vh = window.innerHeight, vw = window.innerWidth, nodes = [];
    var tw = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
      acceptNode: function (n) {
        var p = n.parentElement;
        if (!p || !WORD.test(n.nodeValue) || p.closest(SKIP)) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (tw.nextNode() && nodes.length < 600) nodes.push(tw.currentNode);
    var range = document.createRange();
    nodes.forEach(function (n) {
      range.selectNodeContents(n);
      var r = range.getBoundingClientRect();
      if (!r.width || !r.height || r.bottom < 0 || r.top > vh || r.right < 0 || r.left > vw) return;
      var sp = document.createElement('span');
      sp.className = 'lang-roll';
      n.parentNode.insertBefore(sp, n); sp.appendChild(n);
      list.push({ el: sp, y: Math.max(0, Math.min(1, r.top / vh)) });
    });
    return list;
  }
  function unwrapWords(list) {
    list.forEach(function (w) {
      var sp = w.el, p = sp.parentNode;
      w.el.getAnimations().forEach(function (a) { a.cancel(); });
      if (!p) return; // already replaced by a re-render
      while (sp.firstChild) p.insertBefore(sp.firstChild, sp);
      p.removeChild(sp);
    });
  }
  document.addEventListener('click', function (e) {
    var b = e.target.closest && e.target.closest('[data-action="toggle-theme"], [data-action="toggle-lang"]');
    if (!b || busy || reduce) return;
    var root = document.documentElement;
    // Phones and tablets: the fancy effects below are too heavy there (hundreds of animated text spans, full-page
    // snapshots over blurred layers), so they stutter. Keep it plain and instant instead:
    //   language -> swaps straight away, no animation
    //   theme    -> every colour changes in the same frame (individual colour fades are switched off for that moment)
    var mobile = !!(window.matchMedia && (matchMedia('(max-width: 899px)').matches || matchMedia('(pointer: coarse)').matches));
    if (mobile) {
      // Language stays instant on phones (too many animated spans).
      if (b.getAttribute('data-action') === 'toggle-lang') return;
      // Theme: keep the circle reveal when the browser supports it (handled below, with a shorter duration).
      // Otherwise fall back to the instant switch.
      if (!document.startViewTransition) {
        root.classList.add('theme-instant'); // app.js handles this same click right after us, then we release it
        requestAnimationFrame(function () { requestAnimationFrame(function () { root.classList.remove('theme-instant'); }); });
        return;
      }
    }
    if (b.getAttribute('data-action') === 'toggle-lang') {
      // Language: the words roll like a counter. Old words slide up and fade, new words rise from below,
      // top of the screen first, like a wave. Cards, bars and icons never move.
      e.stopImmediatePropagation(); busy = true;
      b.classList.remove('flipping'); void b.offsetWidth; b.classList.add('flipping');
      var out = wrapWords(), last = 0;
      out.forEach(function (w) {
        var d = w.y * 70; last = Math.max(last, d);
        w.el.animate([{ top: '0', opacity: 1 }, { top: '-.55em', opacity: 0 }], { duration: 140, delay: d, easing: 'ease-in', fill: 'forwards' });
      });
      setTimeout(function () {
        unwrapWords(out);
        b.click();                 // busy is true, so this click goes straight to app.js and swaps the language
        var inn = wrapWords(), end = 0;
        inn.forEach(function (w) {
          var d = w.y * 160; end = Math.max(end, d);
          w.el.animate([{ top: '.55em', opacity: 0 }, { top: '0', opacity: 1 }], { duration: 260, delay: d, easing: 'cubic-bezier(.2, .8, .3, 1.25)', fill: 'backwards' });
        });
        setTimeout(function () { unwrapWords(inn); }, end + 300);
      }, last + 150);
      setTimeout(function () { b.classList.remove('flipping'); busy = false; }, 650);
      return;
    }
    if (document.startViewTransition) {
      e.stopImmediatePropagation(); busy = true;
      var isTheme = b.getAttribute('data-action') === 'toggle-theme';
      var x = 0, y = 0, end = 0;
      if (isTheme) {
        // The new theme grows out of the button like a circle, slowly, until it covers the whole page.
        var r = b.getBoundingClientRect();
        x = r.left + r.width / 2; y = r.top + r.height / 2;
        end = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
        root.classList.add('vt-theme');
      }
      // On phones, switch off per-element colour fades during the reveal: the snapshot does the animating.
      if (mobile) root.classList.add('theme-instant');
      var vt = document.startViewTransition(function () { b.click(); });
      if (isTheme) {
        vt.ready.then(function () {
          root.animate(
            { clipPath: ['circle(0px at ' + x + 'px ' + y + 'px)', 'circle(' + end + 'px at ' + x + 'px ' + y + 'px)'] },
            { duration: mobile ? 550 : 900, easing: 'cubic-bezier(.4, 0, .2, 1)', pseudoElement: '::view-transition-new(root)' }
          );
        }, function () { /* ignore */ });
      }
      var done = function () { busy = false; root.classList.remove('vt-theme', 'theme-instant'); };
      vt.finished.then(done, done);
    } else if (b.getAttribute('data-action') === 'toggle-theme') {
      root.classList.add('theme-fade');
      setTimeout(function () { root.classList.remove('theme-fade'); }, 650);
    }
  }, true);
})();