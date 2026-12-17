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
    $$('[data-navx]').forEach(function (x) {
      var b = x.querySelector('button');
      var set = function (on) { x.classList.toggle('is-open', on); b.setAttribute('aria-expanded', on); };
      b.addEventListener('click', function (e) { e.stopPropagation(); set(!x.classList.contains('is-open')); });
      document.addEventListener('click', function (e) { if (!x.contains(e.target)) set(false); });
      document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    });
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

  /* Pass calculator: coach category and lesson format */
  $$('[data-calc]').forEach(function (box) {
    var rows = JSON.parse(box.getAttribute('data-calc'));
    var ru = box.getAttribute('data-lang') === 'ru';
    var fmt = function (n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ru ? ' ' : ',') + ' ₸'; };
    var out = function (k) { return $('[data-o="' + k + '"]', box); };
    box.addEventListener('change', function () {
      var c = $('input[name="calc-c"]:checked', box).value, f = $('input[name="calc-f"]:checked', box).value;
      var r = rows[c][f];
      out('single').textContent = fmt(r[0]);
      out('pack').textContent = fmt(r[1]);
      out('per').hidden = f === 'solo';
      var tab = doc.getElementById('tr-' + c);
      if (tab && tab.getAttribute('aria-selected') !== 'true') tab.click();
    });
    $$('.tierpick [data-tab]').forEach(function (tab) {
      tab.addEventListener('click', function () {
        var r = $('input[name="calc-c"][value="' + tab.id.replace('tr-', '') + '"]', box);
        if (r && !r.checked) { r.checked = true; r.dispatchEvent(new Event('change', { bubbles: true })); }
      });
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

  /* Request form: builds the message and opens WhatsApp */
  $$('[data-waform]').forEach(function (form) {
    var m = JSON.parse(form.getAttribute('data-waform'));
    /* The master coach teaches amateurs of any age: the option is unavailable only for an athlete */
    var who = form.elements.who, coach = form.elements.coach, cnote = form.querySelector('[data-coachnote]');
    var syncCoach = function () {
      var adult = who.selectedIndex !== 2;
      coach.options[2].disabled = !adult;
      if (!adult && coach.selectedIndex === 2) coach.selectedIndex = 1;
      if (cnote) cnote.hidden = adult;
    };
    who.addEventListener('change', syncCoach); syncCoach();
    form.elements.name.addEventListener('input', function () {
      if (this.value.trim()) { this.removeAttribute('aria-invalid'); var er = $('.fld-err', form); if (er) er.hidden = true; }
    });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = form.elements.name;
      var err = $('.fld-err', form);
      if (!name.value.trim()) { name.focus(); name.setAttribute('aria-invalid', 'true'); if (err) err.hidden = false; return; }
      name.removeAttribute('aria-invalid'); if (err) err.hidden = true;
      var days = $$('input[name="days"]:checked', form).map(function (i) { return i.value; }).join(', ');
      var lines = [m.hello, m.name + ': ' + name.value.trim(), m.who + ': ' + form.elements.who.value];
      if (form.elements.age.value) lines.push(m.age + ': ' + form.elements.age.value);
      lines.push(m.level + ': ' + form.elements.level.value, m.format + ': ' + form.elements.format.value, m.coach + ': ' + form.elements.coach.value);
      if (days) lines.push(m.days + ': ' + days);
      var time = $$('input[name="time"]:checked', form).map(function (i) { return i.value; }).join('; ');
      if (time) lines.push(m.time + ': ' + time);
      if (form.elements.note.value.trim()) lines.push(m.note + ': ' + form.elements.note.value.trim());
      var url = 'https://wa.me/' + form.getAttribute('data-phone') + '?text=' + encodeURIComponent(lines.join('\n'));
      window.open(url, '_blank', 'noopener');
      var sent = $('[data-sent]', form);
      if (sent) { $('[data-sentlink]', sent).href = url; sent.hidden = false; }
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
    var foot = $('.cta') || $('.ft');
    var bar = function () {
      var nearEnd = foot && foot.getBoundingClientRect().top < window.innerHeight;
      sbar.classList.toggle('on', window.scrollY > 520 && !nearEnd);
    };
    window.addEventListener('scroll', bar, { passive: true });
    bar();
  }

  /* Photo viewer: a gallery photo opens full size, arrows move through its row */
  var zoomLinks = $$('[data-zoom]');
  if (zoomLinks.length && window.HTMLDialogElement) {
    var dlg = document.createElement('dialog');
    dlg.className = 'zoom';
    dlg.innerHTML = '<div class="zoom-in"><img alt=""></div><button type="button" class="zoom-x" aria-label="Close">\u00d7</button><button type="button" class="zoom-p" aria-label="Previous">\u2039</button><button type="button" class="zoom-n" aria-label="Next">\u203a</button>';
    document.body.appendChild(dlg);
    var zimg = $('img', dlg), set = [], at = 0;
    var show = function (i) {
      at = (i + set.length) % set.length;
      zimg.src = set[at].href;
      zimg.alt = ($('img', set[at]) || {}).alt || '';
    };
    zoomLinks.forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        set = $$('[data-zoom]', a.closest('[data-gal]') || document);
        show(set.indexOf(a));
        dlg.showModal();
      });
    });
    $('.zoom-x', dlg).addEventListener('click', function () { dlg.close(); });
    $('.zoom-p', dlg).addEventListener('click', function () { show(at - 1); });
    $('.zoom-n', dlg).addEventListener('click', function () { show(at + 1); });
    $('.zoom-in', dlg).addEventListener('click', function (e) { if (e.target !== zimg) dlg.close(); });
    dlg.addEventListener('keydown', function (e) {
      if (e.key === 'ArrowLeft') show(at - 1);
      if (e.key === 'ArrowRight') show(at + 1);
    });
  }

  /* First screen: headline lines rise once the page is ready */
  root.classList.add('ready');
})();
