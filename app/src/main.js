(function () {
  // Phone menu: side drawer from the right (respondent R07), closed by X, backdrop or Escape.
  var burger = document.querySelector('.burger');
  var drawer = document.getElementById('drawer');
  var backdrop = document.querySelector('.dr-backdrop');
  function setDrawer(open) {
    if (!drawer) return;
    drawer.hidden = !open; backdrop.hidden = !open;
    document.body.classList.toggle('lock', open);
    burger.setAttribute('aria-expanded', open ? 'true' : 'false');
    requestAnimationFrame(function () { drawer.classList.toggle('in', open); });
    (open ? drawer.querySelector('.dr-close') : burger).focus();
  }
  if (burger && drawer) {
    burger.addEventListener('click', function () { setDrawer(true); });
    drawer.querySelector('.dr-close').addEventListener('click', function () { setDrawer(false); });
    backdrop.addEventListener('click', function () { setDrawer(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !drawer.hidden) setDrawer(false); });
  }

  // Home statistics: campus tabs
  var stTabs = document.querySelectorAll('[data-st]');
  stTabs.forEach(function (t) {
    t.addEventListener('click', function () {
      stTabs.forEach(function (x) { var on = x === t; x.classList.toggle('on', on); x.setAttribute('aria-selected', on ? 'true' : 'false'); });
      document.querySelectorAll('[data-stp]').forEach(function (p) { p.hidden = p.getAttribute('data-stp') !== t.getAttribute('data-st'); });
    });
  });

  // Generic dot carousel: slides switched by class or by translating a track.
  function carousel(opts) {
    var dots = opts.dots ? Array.prototype.slice.call(opts.dots.querySelectorAll('button')) : [];
    var idx = opts.start || 0;
    var timer;
    function show(i) {
      idx = (i + opts.count) % opts.count;
      opts.render(idx);
      dots.forEach(function (d, n) { d.classList.toggle('on', n === idx); });
    }
    function play() {
      if (!opts.interval) return;
      clearInterval(timer);
      timer = setInterval(function () { if (!opts.active || opts.active()) show(idx + 1); }, opts.interval);
    }
    dots.forEach(function (d, n) { d.addEventListener('click', function () { show(n); play(); }); });
    show(idx);
    play();
    return { show: show };
  }

  // Hero banner (fade)
  var slides = document.querySelectorAll('.hero .slide');
  if (slides.length) {
    var hero = carousel({
      count: slides.length,
      dots: document.querySelector('.hero-dots'),
      interval: 6000,
      render: function (i) { slides.forEach(function (s, n) { s.classList.toggle('active', n === i); }); }
    });
    var prev = document.querySelector('.hero-nav.prev');
    var next = document.querySelector('.hero-nav.next');
    var cur = 0;
    if (prev) prev.addEventListener('click', function () { cur = (cur + slides.length - 1) % slides.length; hero.show(cur); });
    if (next) next.addEventListener('click', function () { cur = (cur + 1) % slides.length; hero.show(cur); });
  }

  // Latest catalog (slide)
  var lcTrack = document.querySelector('.lc-track');
  if (lcTrack) {
    carousel({
      count: lcTrack.children.length,
      start: window.innerWidth < 768 ? 0 : (window.innerWidth < 992 ? 2 : 1),
      dots: document.querySelector('.lc-dots'),
      interval: 7000,
      render: function (i) { lcTrack.style.transform = 'translateX(' + (-100 * i) + '%)'; }
    });
    setTimeout(function () { lcTrack.classList.add('ready'); }, 100);
  }

  // Quick access (only a carousel on phones)
  var qaTrack = document.querySelector('.qa-track');
  if (qaTrack) {
    var mq = window.matchMedia('(max-width: 767px)');
    var qa = carousel({
      count: qaTrack.children.length,
      dots: document.querySelector('.qa-dots'),
      render: function (i) { qaTrack.style.transform = mq.matches ? 'translateX(' + (-100 * i) + '%)' : ''; }
    });
    mq.addEventListener('change', function () { qa.show(0); });
  }

  // Floating helpers close button
  var fl = document.querySelector('.floaters');
  var flc = document.querySelector('.fl-close');
  if (fl && flc) flc.addEventListener('click', function () { fl.classList.toggle('closed'); });

  // Services tabs
  var tabs = document.querySelectorAll('.tab');
  tabs.forEach(function (t) {
    t.addEventListener('click', function () {
      tabs.forEach(function (x) { x.classList.toggle('on', x === t); });
      document.querySelectorAll('[data-pane]').forEach(function (p) { p.hidden = p.getAttribute('data-pane') !== t.getAttribute('data-tab'); });
    });
  });

  // Quick filter on services / guides
  document.querySelectorAll('[data-filter]').forEach(function (inp) {
    inp.addEventListener('input', function () {
      var q = inp.value.trim().toLowerCase();
      document.querySelectorAll(inp.getAttribute('data-filter')).forEach(function (card) {
        var links = card.querySelectorAll('.svc-l, .svc-hl');
        var title = card.querySelector('h2').textContent.toLowerCase();
        var any = !q || title.indexOf(q) >= 0;
        links.forEach(function (l) {
          var hit = !q || title.indexOf(q) >= 0 || l.textContent.toLowerCase().indexOf(q) >= 0;
          l.style.display = hit ? '' : 'none';
          if (hit) any = true;
        });
        card.classList.toggle('hide', !any);
      });
    });
  });

  // Small status message (shared by language switch and accessibility panel)
  var gt = document.getElementById('gtoast');
  function say(msg) {
    if (!gt) return;
    gt.textContent = msg; gt.hidden = false;
    clearTimeout(say.t); say.t = setTimeout(function () { gt.hidden = true; }, 2600);
  }

  // Dropdown menus: click/tap to open (hover alone does not work on phones)
  var dds = document.querySelectorAll('.has-dd');
  function closeDd(except) {
    dds.forEach(function (li) {
      if (li === except) return;
      li.classList.remove('open');
      var b = li.querySelector('button.nav-link'); if (b) b.setAttribute('aria-expanded', 'false');
    });
  }
  dds.forEach(function (li) {
    var b = li.querySelector('button.nav-link');
    if (!b) return;
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var open = !li.classList.contains('open');
      closeDd(li);
      li.classList.toggle('open', open);
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function (e) { if (!e.target.closest('.has-dd')) closeDd(); });

  // Language switch: only Indonesian exists in this prototype
  document.querySelectorAll('[data-lang]').forEach(function (a) {
    a.addEventListener('click', function (e) { e.preventDefault(); say('Versi bahasa Inggris belum tersedia di prototipe ini.'); });
  });
  document.querySelectorAll('.lang a.on').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault(); }); });

  // Floating panels (accessibility, help)
  var panels = document.querySelectorAll('.fl-panel');
  function closePanels(except) {
    panels.forEach(function (p) { if (p !== except) p.hidden = true; });
    document.querySelectorAll('[data-panel]').forEach(function (b) { b.setAttribute('aria-expanded', String(!!except && b.getAttribute('data-panel') === except.id)); });
  }
  document.querySelectorAll('[data-panel]').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var p = document.getElementById(b.getAttribute('data-panel'));
      var open = p.hidden;
      closePanels(open ? p : null);
      p.hidden = !open;
      if (open) { var f = p.querySelector('button, input, a'); if (f) f.focus(); }
    });
  });
  panels.forEach(function (p) {
    p.addEventListener('click', function (e) { e.stopPropagation(); });
    var x = p.querySelector('.flp-x'); if (x) x.addEventListener('click', function () { closePanels(null); });
  });
  document.addEventListener('click', function () { closePanels(null); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') { closePanels(null); closeDd(); } });

  // Accessibility settings, kept across pages
  var root = document.documentElement;
  var A11Y_KEY = 'ol-a11y';
  var a11y;
  try { a11y = JSON.parse(localStorage.getItem(A11Y_KEY)) || {}; } catch (err) { a11y = {}; }
  function applyA11y() {
    root.style.setProperty('--fsz', String((Number(a11y.fs) || 100) / 100));
    ['contrast', 'links', 'motion'].forEach(function (k) { root.classList.toggle('a11y-' + k, !!a11y[k]); });
    document.querySelectorAll('[data-fs]').forEach(function (b) { b.setAttribute('aria-pressed', String((a11y.fs || '100') === b.getAttribute('data-fs'))); });
    document.querySelectorAll('[data-a11y]').forEach(function (c) { c.checked = !!a11y[c.getAttribute('data-a11y')]; });
  }
  function saveA11y() { try { localStorage.setItem(A11Y_KEY, JSON.stringify(a11y)); } catch (err) { /* private mode */ } applyA11y(); }
  document.querySelectorAll('[data-fs]').forEach(function (b) { b.addEventListener('click', function () { a11y.fs = b.getAttribute('data-fs'); saveA11y(); }); });
  document.querySelectorAll('[data-a11y]').forEach(function (c) { c.addEventListener('change', function () { a11y[c.getAttribute('data-a11y')] = c.checked; saveA11y(); }); });
  document.querySelectorAll('[data-a11y-reset]').forEach(function (b) { b.addEventListener('click', function () { a11y = {}; saveA11y(); say('Pengaturan tampilan dikembalikan.'); }); });
  applyA11y();

  // Info placeholder page: title from ?t=
  var info = document.getElementById('info');
  if (info) {
    var t = new URLSearchParams(location.search).get('t') || 'Informasi';
    document.title = t + ' - Open Library';
    info.querySelectorAll('[data-t]').forEach(function (el) { el.textContent = t; });
    var last = info.querySelector('.crumbs b'); if (last) last.textContent = t;
    var q = info.querySelector('[data-q]'); if (q) q.href = '/home/catalog.html?q=' + encodeURIComponent(t);
    var back = info.querySelector('[data-back]');
    if (back) back.addEventListener('click', function () { if (history.length > 1) history.back(); else location.href = '/'; });
  }
})();
