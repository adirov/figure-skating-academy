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


  /* Reviews: approved reviews load from the database; the form sends a new one for moderation */
  var escH = function (v) { return String(v == null ? '' : v).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); };
  var starRow = function (n, label) {
    var s = '';
    for (var i = 1; i <= 5; i++) s += '<i class="' + (i <= n ? 'on' : '') + '"></i>';
    return '<span class="stars" role="img" aria-label="' + escH(label.replace('{n}', n)) + '">' + s + '</span>';
  };
  $$('[data-reviews]').forEach(function (box) {
    var c = JSON.parse(box.getAttribute('data-reviews'));
    var date = function (iso) {
      try { return new Intl.DateTimeFormat(c.lang === 'en' ? 'en-GB' : 'ru-RU', { month: 'long', year: 'numeric', timeZone: 'Asia/Almaty' }).format(new Date(iso)); } catch (e) { return ''; }
    };
    var empty = function () { box.innerHTML = '<div class="empty"><p><b>' + escH(c.empty) + '</b></p></div>'; };
    fetch(c.url + '/rest/v1/reviews?select=id,created_at,name,role,program,rating,body,reply&order=created_at.desc&limit=200', { headers: { apikey: c.key } })
      .then(function (r) { if (!r.ok) throw r; return r.json(); })
      .then(function (items) {
        if (!items.length) return empty();
        var sum = 0; items.forEach(function (x) { sum += x.rating; });
        var avg = Math.round((sum / items.length) * 10) / 10;
        box.innerHTML = '<p class="revs-sum">' + starRow(Math.round(avg), c.stars) + ' <b>' + String(avg).replace('.', c.lang === 'en' ? '.' : ',') + '</b> · ' + items.length + '</p><ul class="revs-list">' + items.map(function (x) {
          var meta = [c.roles[x.role], x.program].filter(Boolean).map(escH).join(' · ');
          return '<li class="rev"><div class="rev-h"><b class="rev-n">' + escH(x.name) + '</b>' + starRow(x.rating, c.stars) + '</div><p class="rev-m">' + meta + (meta ? ' · ' : '') + escH(date(x.created_at)) + '</p><p class="rev-t">' + escH(x.body).replace(/\n/g, '<br>') + '</p>' + (x.reply ? '<div class="rev-r"><p class="rev-m">' + escH(c.reply) + '</p><p>' + escH(x.reply).replace(/\n/g, '<br>') + '</p></div>' : '') + '</li>';
        }).join('') + '</ul>';
      })
      .catch(empty);

    var form = $('[data-revform]');
    if (!form) return;
    var opened = Date.now();
    var cid;
    try { cid = localStorage.getItem('fsa-rid'); if (!cid) { cid = (crypto.randomUUID ? crypto.randomUUID() : 'xxxxxxxx-xxxx-4xxx-8xxx-xxxxxxxxxxxx'.replace(/x/g, function () { return (Math.random() * 16 | 0).toString(16); })); localStorage.setItem('fsa-rid', cid); } } catch (e) { cid = null; }
    var el = form.elements, status = $('[data-status]', form), btnS = $('button[type="submit"]', form), btnT = $('span', btnS);
    var counter = $('[data-count]', form);
    var count = function () { counter.textContent = c.count.replace('{n}', el.body.value.trim().length); };
    el.body.addEventListener('input', count); count();
    var showErr = function (k, on) {
      var e = $('[data-err="' + k + '"]', form); if (e) e.hidden = !on;
      var f = el[k]; if (f && f.setAttribute && !f.length) { if (on) f.setAttribute('aria-invalid', 'true'); else f.removeAttribute('aria-invalid'); }
    };
    var say = function (text) { status.textContent = text; status.hidden = false; };
    var nextDate = function (iso) {
      try { return new Intl.DateTimeFormat(c.lang === 'en' ? 'en-GB' : 'ru-RU', { day: 'numeric', month: 'long', timeZone: 'Asia/Almaty' }).format(new Date(iso)); } catch (e) { return ''; }
    };
    form.addEventListener('input', function (e) { if (e.target.name) showErr(e.target.name, false); });
    form.addEventListener('change', function (e) { if (e.target.name) showErr(e.target.name, false); });
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      status.hidden = true;
      var role = ($('input[name="role"]:checked', form) || {}).value;
      var rating = Number(($('input[name="rating"]:checked', form) || {}).value || 0);
      var body = el.body.value.trim(), phoneDigits = el.phone.value.replace(/\D/g, '');
      var checks = { name: el.name.value.trim().length >= 2, role: !!role, rating: rating > 0, body: body.length >= 20 && body.length <= 1500, phone: phoneDigits.length >= 10 && phoneDigits.length <= 15, consent: el.consent.checked };
      var first = null;
      Object.keys(checks).forEach(function (k) { showErr(k, !checks[k]); if (!checks[k] && !first) first = k; });
      if (first) { var f = el[first]; (f.length ? f[0] : f).focus(); return; }
      try {
        var until = localStorage.getItem('fsa-rnext');
        if (until && new Date(until) > new Date()) { say(c.errs.weekly.replace('{date}', nextDate(until))); return; }
      } catch (er) {}
      btnS.disabled = true; btnT.textContent = c.sending;
      fetch(c.url + '/functions/v1/submit-review', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', apikey: c.key },
        body: JSON.stringify({ name: el.name.value, role: role, program: el.program.value, rating: rating, body: body, phone: el.phone.value, consent: true, lang: c.lang, client_id: cid, hp: el.website.value, t: Date.now() - opened }),
      })
        .then(function (r) { return r.json().catch(function () { return {}; }).then(function (d) { return { s: r.status, d: d }; }); })
        .then(function (res) {
          if (res.s === 200 && res.d.ok) {
            try { localStorage.setItem('fsa-rnext', new Date(Date.now() + 7 * 864e5).toISOString()); } catch (er) {}
            form.reset(); count();
            say(c.ok);
          } else if (res.d.error === 'weekly_limit') {
            try { localStorage.setItem('fsa-rnext', res.d.next); } catch (er) {}
            say(c.errs.weekly.replace('{date}', nextDate(res.d.next)));
          } else if (res.d.error === 'network_limit') say(c.errs.network);
          else if (res.d.error === 'too_fast') { opened = Date.now() - 4000; say(c.errs.fast); }
          else if (res.d.error === 'invalid' && res.d.fields) { res.d.fields.forEach(function (k) { showErr(k, true); }); }
          else say(c.errs.fail);
        })
        .catch(function () { say(c.errs.fail); })
        .then(function () { btnS.disabled = false; btnT.textContent = c.submit; });
    });
  });

  /* Review moderation (hidden page): approve, reject, reply, delete */
  $$('[data-mod]').forEach(function (box) {
    var api = JSON.parse(box.getAttribute('data-mod')).url + '/functions/v1/review-admin';
    var login = $('[data-modlogin]', box), app = $('[data-modapp]', box), list = $('[data-modlist]', box), err = $('[data-moderr]', box);
    var key = '', items = [], filter = 'pending';
    try { key = sessionStorage.getItem('fsa-mod') || ''; } catch (e) {}
    var call = function (data) {
      data.key = key;
      return fetch(api, { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(data) })
        .then(function (r) { return r.json().then(function (d) { if (!r.ok) throw d; return d; }); });
    };
    var roles = { parent: 'Родитель', student: 'Ученик' };
    var names = { pending: 'На проверке', approved: 'Опубликован', rejected: 'Отклонён' };
    var fmt = function (iso) { return new Intl.DateTimeFormat('ru-RU', { dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Almaty' }).format(new Date(iso)); };
    var render = function () {
      ['pending', 'approved', 'rejected'].forEach(function (s) { $('[data-n="' + s + '"]', box).textContent = items.filter(function (x) { return x.status === s; }).length; });
      $$('[data-f]', box).forEach(function (b) { b.setAttribute('aria-selected', b.getAttribute('data-f') === filter); });
      var rows = items.filter(function (x) { return x.status === filter; });
      list.innerHTML = rows.length ? rows.map(function (x) {
        return '<article class="mod-i" data-id="' + x.id + '"><div class="rev-h"><b class="rev-n">' + escH(x.name) + '</b>' + starRow(x.rating, '{n}/5') + '</div>' +
          '<p class="rev-m">' + [roles[x.role], x.program, fmt(x.created_at), x.lang.toUpperCase()].filter(Boolean).map(escH).join(' · ') + '</p>' +
          '<p class="rev-m">Телефон (не публикуется): <a href="https://wa.me/' + escH(String(x.phone).replace(/\D/g, '')) + '" target="_blank" rel="noopener">' + escH(x.phone) + '</a></p>' +
          '<p class="rev-t">' + escH(x.body).replace(/\n/g, '<br>') + '</p>' +
          '<label class="fld fld--w"><span>Ответ академии (необязательно, публикуется под отзывом)</span><textarea rows="2" maxlength="1000" data-reply>' + escH(x.reply || '') + '</textarea></label>' +
          '<div class="mod-act">' +
          (x.status !== 'approved' ? '<button type="button" class="btn btn--primary" data-act="approved"><span>Опубликовать</span></button>' : '<button type="button" class="btn btn--ghost" data-act="approved"><span>Сохранить ответ</span></button>') +
          (x.status !== 'rejected' ? '<button type="button" class="btn btn--ghost" data-act="rejected"><span>Отклонить</span></button>' : '') +
          (x.status !== 'pending' ? '<button type="button" class="btn btn--ghost" data-act="pending"><span>Вернуть на проверку</span></button>' : '') +
          '<button type="button" class="btn btn--link" data-act="delete"><span>Удалить</span></button></div></article>';
      }).join('') : '<p class="form-hint">Здесь пусто.</p>';
    };
    var load = function () {
      return call({ action: 'list' }).then(function (d) {
        items = d.items; login.hidden = true; app.hidden = false; render();
      });
    };
    var fail = function (d) {
      err.textContent = d && d.error === 'key' ? 'Неверный пароль.' : 'Не удалось загрузить. Проверьте интернет и попробуйте ещё раз.';
      err.hidden = false; login.hidden = false; app.hidden = true;
      try { sessionStorage.removeItem('fsa-mod'); } catch (e) {}
    };
    login.addEventListener('submit', function (e) {
      e.preventDefault(); err.hidden = true;
      key = login.elements.key.value;
      load().then(function () { try { sessionStorage.setItem('fsa-mod', key); } catch (er) {} }).catch(fail);
    });
    if (key) load().catch(fail);
    $$('[data-f]', box).forEach(function (b) { b.addEventListener('click', function () { filter = b.getAttribute('data-f'); render(); }); });
    $('[data-out]', box).addEventListener('click', function () { key = ''; try { sessionStorage.removeItem('fsa-mod'); } catch (e) {} app.hidden = true; login.hidden = false; login.reset(); });
    list.addEventListener('click', function (e) {
      var b = e.target.closest('[data-act]'); if (!b) return;
      var card = b.closest('[data-id]'), id = Number(card.getAttribute('data-id')), act = b.getAttribute('data-act');
      if (act === 'delete' && !window.confirm('Удалить отзыв насовсем?')) return;
      var req = act === 'delete' ? { action: 'delete', id: id } : { action: 'set', id: id, status: act, reply: $('[data-reply]', card).value };
      $$('button', card).forEach(function (x) { x.disabled = true; });
      call(req).then(load).catch(function (d) { if (d && d.error === 'key') fail(d); else { window.alert('Не удалось сохранить. Попробуйте ещё раз.'); render(); } });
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
