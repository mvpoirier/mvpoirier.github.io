/* mvpoirier.github.io: dark mode button, email link, hero wave, Sims & Sketches player */
(function () {
  // Dark mode: follows the device until the top-right button is pressed, then remembers the choice
  var root = document.documentElement, dmq = window.matchMedia('(prefers-color-scheme: dark)');
  var tb = document.getElementById('theme-btn');
  var sync = function () {
    var dark = root.dataset.theme ? root.dataset.theme === 'dark' : dmq.matches;
    if (dark) root.setAttribute('data-dark', ''); else root.removeAttribute('data-dark');
    if (tb) { tb.setAttribute('aria-pressed', dark); tb.title = dark ? 'Switch to light mode' : 'Switch to dark mode'; }
    return dark;
  };
  sync();
  if (dmq.addEventListener) dmq.addEventListener('change', sync);
  if (tb) tb.addEventListener('click', function () {
    var next = sync() ? 'light' : 'dark';
    root.dataset.theme = next;
    try { localStorage.setItem('mvp-theme', next); } catch (e) {}
    sync();
    document.dispatchEvent(new Event('mvp-theme'));
  });

  // Email link built at runtime so the address is not in the page text
  var u = 'y02oki9hp', d = 'mozmail.com';
  document.querySelectorAll('a.mail').forEach(function (a) { a.href = 'mailto:' + u + '@' + d; });

  // Embeds in posts print as links (shown only on paper: .print-link in site.css)
  document.querySelectorAll('.prose iframe[src]').forEach(function (f) {
    var p = document.createElement('p'), a = document.createElement('a');
    p.className = 'print-link';
    a.href = f.src; a.textContent = f.src.replace(/^https?:\/\//, '');
    p.append((f.title || 'Embedded page') + ': ', a);
    f.after(p);
  });

  // Hero wave: two travelling waves and their standing-wave sum
  var cv = document.getElementById('wave');
  if (cv) {
    var ctx = cv.getContext('2d');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var t = 0, w = 0, h = 0;
    var size = function () {
      var dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = cv.clientWidth; h = cv.clientHeight;
      cv.width = Math.round(w * dpr); cv.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    var tok = function (n) { return getComputedStyle(document.documentElement).getPropertyValue(n).trim(); };
    var line = function (fn, color, width, alpha) {
      ctx.beginPath();
      for (var x = 0; x <= w; x += 3) { var y = h * 0.55 + fn(x); if (x === 0) ctx.moveTo(x, y); else ctx.lineTo(x, y); }
      ctx.globalAlpha = alpha; ctx.strokeStyle = color; ctx.lineWidth = width; ctx.stroke(); ctx.globalAlpha = 1;
    };
    var cA, cS, colours = function () { cA = tok('--accent'); cS = tok('--spark'); };
    var draw = function () {
      ctx.clearRect(0, 0, w, h);
      var k = 2 * Math.PI / 260, om = 0.9, A = Math.min(22, h * 0.18);
      var a = function (x) { return A * Math.sin(k * x - om * t); };
      var b = function (x) { return A * Math.sin(k * x + om * t); };
      line(a, cA, 1.5, 0.35); line(b, cA, 1.5, 0.35);
      line(function (x) { return a(x) + b(x); }, cS, 2.5, 0.9);
    };
    var recolour = function () { colours(); draw(); };
    size(); recolour();
    window.addEventListener('resize', function () { size(); draw(); });
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    if (mq.addEventListener) mq.addEventListener('change', recolour);
    document.addEventListener('mvp-theme', recolour);
    // Same speed on every screen (60 or 120 Hz): move by the time passed. Animate only while the hero is on screen (saves battery when scrolled away)
    if (!reduce) {
      var running = false, visible = true, last = 0;
      var loop = function (now) { if (!visible) { running = false; return; } if (last) t += Math.min(now - last, 100) / 1000; last = now; draw(); requestAnimationFrame(loop); };
      var start = function () { if (!running) { running = true; last = 0; requestAnimationFrame(loop); } };
      if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (es) { visible = es[0].isIntersecting; if (visible) start(); }).observe(cv);
      }
      start();
    }
  }

  // Sims & Sketches: play a tile in the player instead of leaving the page
  var player = document.getElementById('player');
  if (player) {
    var frame = document.getElementById('player-frame');
    var title = document.getElementById('player-title');
    var full = document.getElementById('player-full');
    var lastTile = null, pushed = false;
    var tiles = Array.prototype.slice.call(document.querySelectorAll('a.tile'));
    // Each sim has its own link, such as /sims-sketches/#projectileMotion, and the Back button closes the player
    var simName = function (a) {
      var parts = a.getAttribute('href').replace(/\.html$/, '').split('/');
      var last = parts.pop();
      while (last === 'index' || /^WEEK\d+$/.test(last)) last = parts.pop();
      return last;
    };
    // Swap the frame's page without adding a step to the browser history
    var show = function (url) { frame.contentWindow.location.replace(new URL(url, location.href).href); };
    function hidePlayer() {
      if (player.hidden) return;
      player.hidden = true; show('about:blank');
      if (lastTile) lastTile.focus();
    }
    function closePlayer() {
      if (pushed) history.back(); // popstate then hides the player
      else { history.replaceState(null, '', location.pathname + location.search); hidePlayer(); }
    }
    function openPlayer(a) {
      var name = a.querySelector('h3').textContent;
      title.textContent = name;
      frame.title = name;
      show(a.getAttribute('href'));
      full.href = a.getAttribute('href');
      lastTile = a;
      player.hidden = false;
      var calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      player.scrollIntoView({ behavior: calm ? 'auto' : 'smooth', block: 'start' });
      document.getElementById('player-close').focus({ preventScroll: true });
    }
    function fromLink() {
      var hit = tiles.filter(function (a) { return '#' + simName(a) === location.hash; })[0];
      pushed = !!(history.state && history.state.sim);
      if (hit) openPlayer(hit); else hidePlayer();
    }
    tiles.forEach(function (a) {
      a.addEventListener('click', function (e) {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
        e.preventDefault();
        if (player.hidden) { history.pushState({ sim: true }, '', '#' + simName(a)); pushed = true; }
        else history.replaceState(history.state, '', '#' + simName(a));
        openPlayer(a);
      });
    });
    document.getElementById('player-close').addEventListener('click', closePlayer);
    window.addEventListener('popstate', fromLink);
    if (location.hash) fromLink();
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !player.hidden) closePlayer();
    });
  }
})();
