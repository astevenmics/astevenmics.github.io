/* Interactions for Aljohn Steven Miclat's portfolio.
   Everything here is decoration or navigation help; the content works without it. */
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.querySelector('.menu-btn');
  var nav = document.querySelector('.mainnav');
  if (menuBtn && nav) {
    nav.setAttribute('data-open', 'false');
    menuBtn.addEventListener('click', function () {
      var open = menuBtn.getAttribute('aria-expanded') === 'true';
      menuBtn.setAttribute('aria-expanded', String(!open));
      nav.setAttribute('data-open', String(!open));
      menuBtn.querySelector('span').textContent = open ? 'Menu' : 'Close';
    });
  }

  /* ---------- Modules dropdown ---------- */
  var dd = document.querySelector('.dd');
  if (dd) {
    var panel = document.getElementById(dd.getAttribute('aria-controls'));
    var setDD = function (open) { dd.setAttribute('aria-expanded', String(open)); panel.hidden = !open; };
    dd.addEventListener('click', function (e) { e.stopPropagation(); setDD(dd.getAttribute('aria-expanded') !== 'true'); });
    document.addEventListener('click', function (e) { if (!panel.contains(e.target)) setDD(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && dd.getAttribute('aria-expanded') === 'true') { setDD(false); dd.focus(); } });
  }

  /* ---------- Typing headline ---------- */
  var typed = document.querySelector('[data-type]');
  if (typed) {
    var full = typed.getAttribute('data-type');
    var out = typed.querySelector('.typed');
    if (reduce) { out.textContent = full; }
    else {
      var i = 0;
      (function step() {
        out.textContent = full.slice(0, i);
        if (i++ < full.length) setTimeout(step, i === 1 ? 500 : 70 + Math.random() * 60);
      })();
    }
  }

  /* ---------- Drifting characters ---------- */
  var chars = '{}();<>/=[]#*&+aeijklmnorstuwy01'.split('');
  document.querySelectorAll('.glyphs').forEach(function (layer) {
    var n = window.innerWidth < 700 ? 22 : 48;
    for (var k = 0; k < n; k++) {
      var s = document.createElement('span');
      s.textContent = chars[Math.floor(Math.random() * chars.length)];
      s.style.left = (Math.random() * 100) + '%';
      s.style.top = (Math.random() * 100) + '%';
      s.style.fontSize = (0.75 + Math.random() * 0.8) + 'rem';
      s.style.animationDuration = (9 + Math.random() * 12) + 's';
      s.style.animationDelay = (-Math.random() * 20) + 's';
      layer.appendChild(s);
    }
  });

  /* ---------- Hand-drawn sketches (rough.js) ---------- */
  if (window.rough) {
    var S = {
      laptop: function (r, c, a) {
        return [
          r.rectangle(40, 20, 140, 90, { stroke: c }),
          r.polygon([[25, 112], [195, 112], [210, 132], [10, 132]], { stroke: c }),
          r.line(55, 40, 110, 40, { stroke: a, strokeWidth: 2 }),
          r.line(65, 55, 140, 55, { stroke: c }),
          r.line(65, 70, 120, 70, { stroke: c }),
          r.line(55, 85, 95, 85, { stroke: a, strokeWidth: 2 })
        ];
      },
      papers: function (r, c, a) {
        return [
          r.polygon([[30, 40], [120, 22], [140, 128], [50, 146]], { stroke: c }),
          r.rectangle(70, 20, 95, 125, { stroke: c, fill: 'rgba(0,0,0,0)' }),
          r.line(85, 45, 150, 45, { stroke: c }), r.line(85, 60, 145, 60, { stroke: c }),
          r.line(85, 75, 150, 75, { stroke: c }), r.line(85, 90, 130, 90, { stroke: c }),
          r.circle(185, 110, 34, { stroke: c }), r.path('M200 105 q14 0 12 12 q-2 8 -12 6', { stroke: c }),
          r.line(30, 150, 210, 150, { stroke: a, strokeWidth: 2 })
        ];
      },
      resume: function (r, c, a) {
        return [
          r.rectangle(60, 10, 100, 130, { stroke: c }),
          r.circle(85, 38, 26, { stroke: a, strokeWidth: 2 }),
          r.line(105, 32, 145, 32, { stroke: c }), r.line(105, 44, 135, 44, { stroke: c }),
          r.line(72, 70, 148, 70, { stroke: c }), r.line(72, 84, 140, 84, { stroke: c }),
          r.line(72, 98, 148, 98, { stroke: c }), r.line(72, 112, 120, 112, { stroke: c }),
          r.path('M150 120 l20 -40 l12 6 l-20 40 l-14 6 z', { stroke: c })
        ];
      },
      steps: function (r, c, a) {
        var out = [r.rectangle(60, 10, 100, 130, { stroke: c })];
        [34, 62, 90].forEach(function (y, i) {
          out.push(r.circle(78, y, 16, { stroke: i === 1 ? a : c, strokeWidth: i === 1 ? 2 : 1.3 }));
          out.push(r.line(94, y, 146, y, { stroke: c }));
        });
        out.push(r.path('M72 118 l8 8 l16 -18', { stroke: a, strokeWidth: 2 }));
        out.push(r.line(104, 118, 146, 118, { stroke: c }));
        return out;
      },
      report: function (r, c, a) {
        return [
          r.rectangle(55, 10, 110, 130, { stroke: c }),
          r.line(68, 28, 150, 28, { stroke: c, strokeWidth: 2 }),
          r.line(68, 42, 140, 42, { stroke: c }),
          r.rectangle(72, 95, 14, 30, { stroke: c, fill: a, fillStyle: 'hachure', hachureGap: 4 }),
          r.rectangle(94, 70, 14, 55, { stroke: c, fill: a, fillStyle: 'hachure', hachureGap: 4 }),
          r.rectangle(116, 82, 14, 43, { stroke: c }),
          r.rectangle(138, 60, 14, 65, { stroke: c }),
          r.line(66, 126, 156, 126, { stroke: c })
        ];
      },
      flyer: function (r, c, a) {
        return [
          r.rectangle(60, 10, 100, 130, { stroke: c }),
          r.rectangle(68, 18, 84, 30, { stroke: c, fill: a, fillStyle: 'zigzag', hachureGap: 5 }),
          r.circle(80, 66, 14, { stroke: c }), r.line(92, 66, 148, 66, { stroke: c }),
          r.circle(80, 88, 14, { stroke: c }), r.line(92, 88, 140, 88, { stroke: c }),
          r.ellipse(110, 120, 64, 18, { stroke: a, strokeWidth: 2 })
        ];
      },
      reader: function (r, c, a) {
        return [
          r.circle(70, 45, 40, { stroke: c }),
          r.path('M35 135 q35 -70 70 0', { stroke: c }),
          r.rectangle(120, 40, 70, 90, { stroke: c }),
          r.line(132, 60, 178, 60, { stroke: a, strokeWidth: 2 }), r.line(132, 75, 172, 75, { stroke: c }), r.line(132, 90, 178, 90, { stroke: c }),
          r.path('M95 70 q15 -20 25 -10', { stroke: a, strokeWidth: 2 })
        ];
      },
      scan: function (r, c, a) {
        return [
          r.rectangle(40, 15, 140, 115, { stroke: c }),
          r.line(55, 35, 120, 35, { stroke: c, strokeWidth: 2.5 }),
          r.line(55, 55, 165, 55, { stroke: c }), r.line(55, 68, 150, 68, { stroke: c }),
          r.line(55, 90, 110, 90, { stroke: c, strokeWidth: 2.5 }),
          r.line(55, 108, 160, 108, { stroke: c }),
          r.ellipse(150, 35, 70, 30, { stroke: a, strokeWidth: 2 })
        ];
      },
      target: function (r, c, a) {
        return [
          r.circle(110, 75, 120, { stroke: c }), r.circle(110, 75, 75, { stroke: c }),
          r.circle(110, 75, 28, { stroke: a, fill: a, fillStyle: 'solid' }),
          r.line(185, 15, 115, 72, { stroke: c, strokeWidth: 2 }),
          r.line(185, 15, 196, 30, { stroke: c }), r.line(185, 15, 170, 12, { stroke: c })
        ];
      },
      terminal: function (r, c, a) {
        return [
          r.rectangle(25, 20, 170, 110, { stroke: c }),
          r.line(25, 42, 195, 42, { stroke: c }),
          r.circle(38, 31, 8, { stroke: c }), r.circle(52, 31, 8, { stroke: c }),
          r.path('M42 62 l12 10 l-12 10', { stroke: a, strokeWidth: 2 }),
          r.line(64, 82, 150, 82, { stroke: c }), r.line(42, 104, 120, 104, { stroke: c })
        ];
      },
      mail: function (r, c, a) {
        return [r.rectangle(20, 20, 120, 80, { stroke: c }), r.path('M20 20 l60 45 l60 -45', { stroke: a, strokeWidth: 2 })];
      },
      people: function (r, c, a) {
        return [r.circle(55, 40, 34, { stroke: c }), r.path('M25 100 q30 -55 60 0', { stroke: c }),
                r.circle(110, 40, 34, { stroke: a, strokeWidth: 2 }), r.path('M80 100 q30 -55 60 0', { stroke: a, strokeWidth: 2 })];
      },
      code: function (r, c, a) {
        return [r.path('M50 25 l-30 35 l30 35', { stroke: c, strokeWidth: 2 }), r.path('M110 25 l30 35 l-30 35', { stroke: c, strokeWidth: 2 }),
                r.line(92, 15, 68, 105, { stroke: a, strokeWidth: 2 })];
      },
      pencil: function (r, c, a) {
        return [r.polygon([[30, 120], [130, 20], [150, 40], [50, 140]], { stroke: a, strokeWidth: 1.8 }),
                r.polygon([[30, 120], [50, 140], [18, 152]], { stroke: a, fill: a, fillStyle: 'solid' }),
                r.line(115, 35, 135, 55, { stroke: a })];
      },
      braces: function (r, c) {
        return [r.path('M60 15 q-22 0 -20 25 q2 22 -18 30 q20 8 18 30 q-2 25 20 25', { stroke: c, strokeWidth: 1.8 }),
                r.path('M110 15 q22 0 20 25 q-2 22 18 30 q-20 8 -18 30 q2 25 -20 25', { stroke: c, strokeWidth: 1.8 })];
      },
      arrow: function (r, c) {
        return [r.path('M5 10 q40 35 85 15', { stroke: c, strokeWidth: 1.6 }),
                r.path('M78 14 l13 10 l-15 7', { stroke: c, strokeWidth: 1.6 })];
      },
      ring: function (r, c, a) {
        return [r.ellipse(100, 100, 185, 178, { stroke: a, strokeWidth: 2.2, roughness: 2.2 }),
                r.ellipse(100, 100, 176, 188, { stroke: c, strokeWidth: 1, roughness: 2.6 })];
      }
    };
    var COLORS = { coral: '#e2574c', green: '#2f8f63', mint: '#9fe3c0', blue: '#2563c9', white: '#f1f1ee', ink: '#1f1f21' };

    document.querySelectorAll('svg[data-sketch]').forEach(function (svg) {
      var fn = S[svg.getAttribute('data-sketch')];
      if (!fn) return;
      var c = COLORS[svg.getAttribute('data-color') || 'ink'];
      var a = COLORS[svg.getAttribute('data-accent') || 'coral'];
      var rc = rough.svg(svg, { options: { roughness: 1.6, bowing: 1.5, strokeWidth: 1.3, seed: 7 } });
      fn(rc, c, a).forEach(function (node) { svg.appendChild(node); });
    });
  }

  /* ---------- Pen notes on text (rough-notation) ---------- */
  var startMarks = function () {
  if (window.RoughNotation) {
    var marks = document.querySelectorAll('[data-mark]');
    var colors = { coral: '#e2574c', green: '#2f8f63', blue: '#2563c9', mint: '#9fe3c0', yellow: '#f6dc6b', pink: '#f3b3ae' };
    var show = function (el) {
      if (el._done) return; el._done = true;
      var a = RoughNotation.annotate(el, {
        type: el.getAttribute('data-mark'),
        color: colors[el.getAttribute('data-color') || 'coral'],
        strokeWidth: 2, padding: el.getAttribute('data-mark') === 'circle' ? 8 : 3,
        multiline: true, animate: !reduce, animationDuration: 900, iterations: 1
      });
      a.show();
    };
    if ('IntersectionObserver' in window) {
      var io = new IntersectionObserver(function (entries) {
        entries.forEach(function (e) { if (e.isIntersecting) { setTimeout(function () { show(e.target); }, 250); io.unobserve(e.target); } });
      }, { threshold: 0.8 });
      marks.forEach(function (m) { io.observe(m); });
    } else { marks.forEach(show); }
  }
  };
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(startMarks); else startMarks();
})();
