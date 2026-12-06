(function () {
  'use strict';
  var doc = document, root = doc.documentElement;
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var $ = function (s, el) { return (el || doc).querySelector(s); };
  var $$ = function (s, el) { return Array.prototype.slice.call((el || doc).querySelectorAll(s)); };
  root.classList.add('js');

  /* Header: mobile menu and a compact state after scrolling */
  var hd = $('[data-hd]'), burger = $('[data-burger]');
  if (burger) {
    var setOpen = function (open) {
      burger.setAttribute('aria-expanded', open);
      root.classList.toggle('nav-open', open);
    };
    burger.addEventListener('click', function () { setOpen(burger.getAttribute('aria-expanded') !== 'true'); });
    doc.addEventListener('keydown', function (e) { if (e.key === 'Escape') setOpen(false); });
    $$('.nav a').forEach(function (a) { a.addEventListener('click', function () { setOpen(false); }); });
  }
  var onScroll = function () {
    var y = window.scrollY;
    if (hd) hd.classList.toggle('is-stuck', y > 24);
    var max = doc.documentElement.scrollHeight - window.innerHeight;
    root.style.setProperty('--progress', max > 0 ? (y / max).toFixed(4) : 0);
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* Tabs: programme picker and lesson formats */
  $$('[data-tabs]').forEach(function (box) {
    var tabs = $$('[data-tab]', box), panels = $$('[data-panel]', box);
    var pick = function (i, focus) {
      tabs.forEach(function (t, k) {
        t.setAttribute('aria-selected', k === i);
        t.tabIndex = k === i ? 0 : -1;
        panels[k].hidden = k !== i;
      });
      box.style.setProperty('--i', i);
      if (focus) tabs[i].focus();
    };
    tabs.forEach(function (t, i) {
      t.addEventListener('click', function () { pick(i); });
      t.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); pick((i + 1) % tabs.length, true); }
        if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); pick((i - 1 + tabs.length) % tabs.length, true); }
      });
    });
  });

  /* Pass calculator */
  $$('[data-calc]').forEach(function (box) {
    var rows = JSON.parse(box.getAttribute('data-calc'));
    var ru = box.getAttribute('data-lang') === 'ru';
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ru ? ' ' : ',') + ' ₸'; };
    var out = function (k) { return $('[data-o="' + k + '"]', box); };
    box.addEventListener('change', function () {
      var id = $('input[name="calc-f"]:checked', box).value;
      var r = rows.filter(function (x) { return x.id === id; })[0];
      out('single').textContent = fmt(r.single * 8);
      out('pack').textContent = fmt(r.pack);
      out('save').textContent = fmt(r.single * 8 - r.pack);
      out('per').hidden = !r.per;
    });
  });

  /* Schedule: mark today's row by Almaty time */
  $$('[data-sched]').forEach(function (table) {
    var day;
    try {
      var name = new Intl.DateTimeFormat('en-US', { weekday: 'short', timeZone: 'Asia/Almaty' }).format(new Date());
      day = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].indexOf(name);
    } catch (e) { day = new Date().getDay(); }
    var row = $('tr[data-day="' + day + '"]', table);
    if (row) { row.classList.add('is-today'); var b = $('.sched-today', row); if (b) b.hidden = false; }
  });

  /* Packing checklist, remembered in this browser only */
  $$('[data-checklist]').forEach(function (box) {
    var key = 'afsa-' + box.getAttribute('data-checklist'), saved = [];
    try { saved = JSON.parse(localStorage.getItem(key) || '[]'); } catch (e) {}
    $$('input', box).forEach(function (inp) {
      inp.checked = saved.indexOf(inp.getAttribute('data-i')) > -1;
      inp.addEventListener('change', function () {
        var on = $$('input:checked', box).map(function (i) { return i.getAttribute('data-i'); });
        try { localStorage.setItem(key, JSON.stringify(on)); } catch (e) {}
      });
    });
  });

  /* Request form: builds the message and opens WhatsApp */
  $$('[data-waform]').forEach(function (form) {
    var m = JSON.parse(form.getAttribute('data-waform'));
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name;
      if (!name.value.trim()) { name.focus(); name.setAttribute('aria-invalid', 'true'); return; }
      name.removeAttribute('aria-invalid');
      var days = $$('input[name="days"]:checked', form).map(function (i) { return i.value; }).join(', ');
      var lines = [m.hello, m.name + ': ' + name.value.trim(), m.who + ': ' + form.elements.who.value];
      if (form.elements.age.value) lines.push(m.age + ': ' + form.elements.age.value);
      lines.push(m.level + ': ' + form.elements.level.value, m.format + ': ' + form.elements.format.value);
      if (days) lines.push(m.days + ': ' + days);
      if (form.elements.note.value.trim()) lines.push(m.note + ': ' + form.elements.note.value.trim());
      window.open('https://wa.me/' + form.getAttribute('data-phone') + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  });

  /* FAQ: one answer open at a time */
  $$('.faq').forEach(function (faq) {
    var items = $$('details', faq);
    items.forEach(function (d) {
      d.addEventListener('toggle', function () {
        if (d.open) items.forEach(function (o) { if (o !== d) o.open = false; });
      });
    });
  });

  /* Sections ease in once as they enter the viewport */
  if (!calm && 'IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    $$('.sec > .wrap, .cta-in, .pg-head .wrap').forEach(function (el) {
      if (el.getBoundingClientRect().top > window.innerHeight * 0.9) { el.classList.add('rv'); io.observe(el); }
    });
  }

  /* Ice traces draw themselves the first time they are seen */
  if ('IntersectionObserver' in window) {
    var io2 = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('drawn'); io2.unobserve(en.target); } });
    }, { threshold: 0.15 });
    $$('.traces').forEach(function (el) { io2.observe(el); });
  } else { $$('.traces').forEach(function (el) { el.classList.add('drawn'); }); }

  /* Booking bar on phones appears after the first screen */
  var sbar = $('[data-sbar]');
  if (sbar) {
    var foot = $('.ft');
    var bar = function () {
      var nearEnd = foot && foot.getBoundingClientRect().top < window.innerHeight;
      sbar.classList.toggle('on', window.scrollY > 520 && !nearEnd);
    };
    window.addEventListener('scroll', bar, { passive: true });
    bar();
  }

  /* Posters drift a few pixels with the pointer */
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  if (!calm && fine) {
    $$('[data-drift]').forEach(function (box) {
      var layers = $$('[data-depth]', box), raf = 0;
      box.addEventListener('pointermove', function (e) {
        var r = box.getBoundingClientRect();
        var x = (e.clientX - r.left) / r.width - 0.5, y = (e.clientY - r.top) / r.height - 0.5;
        cancelAnimationFrame(raf);
        raf = requestAnimationFrame(function () {
          layers.forEach(function (l) {
            var d = +l.getAttribute('data-depth');
            l.style.setProperty('--dx', (x * d).toFixed(1) + 'px');
            l.style.setProperty('--dy', (y * d).toFixed(1) + 'px');
          });
        });
      });
      box.addEventListener('pointerleave', function () {
        layers.forEach(function (l) { l.style.setProperty('--dx', '0px'); l.style.setProperty('--dy', '0px'); });
      });
    });
  }

  /* Hero: the pointer leaves a blade trace on the ice, which slowly fades */
  var canvas = $('[data-trace]');
  if (canvas && !calm && fine) {
    var host = canvas.parentNode, c = canvas.getContext('2d'), pts = [], dpr = Math.min(window.devicePixelRatio || 1, 2), running = false;
    var size = function () {
      canvas.width = host.clientWidth * dpr; canvas.height = host.clientHeight * dpr;
      c.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    size();
    window.addEventListener('resize', size);
    var color = getComputedStyle(canvas).color || '#fff';
    var LIFE = 2600;
    var draw = function () {
      var now = performance.now();
      c.clearRect(0, 0, host.clientWidth, host.clientHeight);
      pts = pts.filter(function (p) { return now - p.t < LIFE; });
      c.lineCap = 'round'; c.strokeStyle = color; c.lineWidth = 1.4;
      for (var i = 1; i < pts.length; i++) {
        var a = pts[i - 1], b = pts[i];
        if (b.t - a.t > 140) continue;
        c.globalAlpha = 0.55 * (1 - (now - b.t) / LIFE);
        c.beginPath(); c.moveTo(a.x, a.y); c.lineTo(b.x, b.y); c.stroke();
      }
      c.globalAlpha = 1;
      if (pts.length) requestAnimationFrame(draw); else running = false;
    };
    host.addEventListener('pointermove', function (e) {
      var r = host.getBoundingClientRect();
      pts.push({ x: e.clientX - r.left, y: e.clientY - r.top, t: performance.now() });
      if (pts.length > 400) pts.shift();
      if (!running) { running = true; requestAnimationFrame(draw); }
    });
  }
})();
