/* ==========================================================
   Avery Sun — site script
   - 页面切换（/about /work /play），不刷新整页
   - 导航白色高亮块滑动
   - 导航吸顶时加模糊背景
   - 贴纸悬停/点击动画
   ========================================================== */
(function () {
  'use strict';

  /* ---------- 设置：想加新页面，在这里加一行，并在 index.html 里加一个 <template id="page-名字"> ---------- */
  var ROUTES = {
    about: 'About',
    work: 'Work',
    play: 'Play',
    // work 详情页（模板 id 是 page-work-名字）
    'work/openpaths': 'OpenPaths',
    'work/vice-versa': 'Vice Versa',
    'work/tcssa': 'TCSSA'
  };
  var DEFAULT_ROUTE = 'about';
  var SITE_NAME = 'Avery Sun';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  /* ---------- 网址解析：同时支持 username.github.io/ 和 username.github.io/仓库名/ ---------- */
  var routeRe = new RegExp('^(.*?/)(?:(' + Object.keys(ROUTES).sort(function (a, b) { return b.length - a.length; }).join('|') + ')/?)?(?:index\\.html)?$');

  function parsePath(pathname) {
    var m = pathname.match(routeRe);
    return m ? { base: m[1], route: m[2] || null } : { base: '/', route: null };
  }

  var BASE = parsePath(location.pathname).base;

  var view = document.getElementById('view');
  var navWrap = document.querySelector('.nav-wrap');
  var sentinel = document.querySelector('.nav-sentinel');
  var pillNav = document.querySelector('.pill-nav');
  var indicator = document.querySelector('.pill-indicator');
  var navLinks = pillNav.querySelectorAll('a[data-route]');

  var current = null;
  var renderToken = 0;
  var cleanupPage = null;

  /* ---------- 每个页面的额外功能（about 页的工作证 + 拍立得、play 页的三张卡片） ---------- */
  var PAGE_SETUP = {
    about: function (root) {
      swapImages(root);   // 签名、头像、便签、拍立得标签：有图片就换成图片
      var el = root.querySelector('[data-desk]');
      return el && window.AboutDesk ? window.AboutDesk.mount(el) : null;
    },
    play: function (root) {
      var el = root.querySelector('[data-play]');
      return el && window.PlayPage ? window.PlayPage.mount(el) : null;
    },
    work: function (root) {
      var el = root.querySelector('[data-work]');
      return el && window.WorkPage ? window.WorkPage.mount(el) : null;
    }
  };

  function section(route) { return route.split('/')[0]; }   // work/openpaths → work

  /* 链接一律写成相对网址（href="work"），这里改成以网站根目录为准，
     这样在 /work/openpaths 里打开新标签页也不会跑到 /work/work */
  function fixLinks(scope) {
    scope.querySelectorAll('a[data-route]').forEach(function (a) {
      a.setAttribute('href', BASE + a.dataset.route);
    });
  }
  window.Site = { fixLinks: fixLinks };

  /* ---------- 可替换图片：<img data-src="..."> 存在就显示图片、隐藏它前面的占位；
     不存在就继续显示占位（代码画的线条 / 斜体文字） ---------- */
  function swapImages(scope, onAllDone) {
    var imgs = scope.querySelectorAll('img[data-src]');
    var pending = imgs.length;
    if (!pending) { if (onAllDone) onAllDone(); return; }
    imgs.forEach(function (img) {
      function finish(ok) {
        if (ok) {
          img.classList.add('is-loaded');
          if (img.previousElementSibling) img.previousElementSibling.classList.add('is-replaced');
        }
        if (--pending === 0 && onAllDone) onAllDone();
      }
      img.addEventListener('load', function () { finish(true); }, { once: true });
      img.addEventListener('error', function () { finish(false); }, { once: true });
      img.src = img.getAttribute('data-src');
    });
  }

  /* 主标题的手绘批注 */
  (function loadHandDrawn() {
    var headline = document.querySelector('.headline');
    if (!headline) return;
    function release() { headline.classList.remove('hand-pending'); }
    var timer = setTimeout(release, 1200);   // 最多等 1.2 秒
    swapImages(headline, function () { clearTimeout(timer); release(); });
  })();

  /* 底部的手写 let's connect! 和箭头 */
  var footerEl = document.querySelector('.site-footer');
  if (footerEl) swapImages(footerEl);

  /* ---------- 导航高亮块 ---------- */
  function moveIndicator(instant) {
    var active = pillNav.querySelector('a.is-active');
    if (!active) return;
    if (instant) indicator.style.transition = 'none';
    indicator.style.width = active.offsetWidth + 'px';
    indicator.style.transform = 'translateX(' + active.offsetLeft + 'px)';
    if (instant) {
      void indicator.offsetWidth;
      indicator.style.transition = '';
    }
  }

  function setActive(route) {
    navLinks.forEach(function (a) {
      var on = a.dataset.route === section(route);
      a.classList.toggle('is-active', on);
      if (on) a.setAttribute('aria-current', 'page');
      else a.removeAttribute('aria-current');
    });
    moveIndicator(false);
  }

  /* ---------- 切换内容区 ---------- */
  function render(route, animate) {
    var tpl = document.getElementById('page-' + route.replace('/', '-'));
    if (!tpl) return;
    var token = ++renderToken;

    function swap() {
      if (token !== renderToken) return;
      if (cleanupPage) { cleanupPage(); cleanupPage = null; }
      view.replaceChildren(tpl.content.cloneNode(true));
      applyDrafts(view);
      view.dataset.page = section(route);
      fixLinks(view);
      var setup = PAGE_SETUP[section(route)];
      if (setup) cleanupPage = setup(view) || null;
    }

    if (!animate || reduceMotion.matches) {
      swap();
      return;
    }

    view.classList.add('is-leaving');
    setTimeout(function () {
      if (token !== renderToken) return;
      swap();
      view.classList.remove('is-leaving');
      view.classList.add('is-entering');
      void view.offsetWidth;            // 让浏览器先“记住”起始状态
      view.classList.remove('is-entering');
    }, 200);
  }

  /* ---------- 草稿开关（config.js）：线上隐藏还没做完的部分 ----------
     data-draft="开关名"：开关为 false 时在线上删掉；
     再加 data-draft-soon：不删，换成一行不可点的“标题 + coming soon” */
  var DRAFT = window.SITE_DRAFT || { show: function () { return true; }, routeVisible: function () { return true; } };
  function applyDrafts(root) {
    root.querySelectorAll('[data-draft]').forEach(function (n) {
      if (DRAFT.show(n.getAttribute('data-draft'))) return;
      if (!n.hasAttribute('data-draft-soon')) { n.remove(); return; }
      var name = n.querySelector('.work-name');
      var soon = document.createElement('div');
      soon.className = 'work-item is-soon';
      var meta = document.createElement('p');
      meta.className = 'work-meta';
      var a = document.createElement('span');
      a.className = 'work-name';
      a.textContent = name ? name.textContent : '';
      var b = document.createElement('span');
      b.className = 'work-year';
      b.textContent = 'coming soon';
      meta.appendChild(a);
      meta.appendChild(b);
      soon.appendChild(meta);
      n.replaceWith(soon);
    });
  }

  function go(route, opts) {
    opts = opts || {};
    if (!ROUTES[route]) route = DEFAULT_ROUTE;
    // 线上还没开放的详情页：跳回 work 列表
    if (!DRAFT.routeVisible(route)) {
      route = 'work';
      opts.push = false;
      try { history.replaceState({ route: route }, '', BASE + route + location.search); } catch (e) {}
    }

    setActive(route);
    document.title = SITE_NAME + ' — ' + ROUTES[route];

    if (opts.push) {
      try { history.pushState({ route: route }, '', BASE + route); } catch (e) { /* 本地直接打开文件时忽略 */ }
    }

    if (route !== current) {
      current = route;
      render(route, opts.animate !== false);
    }

    // 如果已经往下滚了很多，切换后回到内容区顶部
    if (opts.push && window.scrollY > sentinel.offsetTop) {
      window.scrollTo({ top: sentinel.offsetTop, behavior: reduceMotion.matches ? 'auto' : 'smooth' });
    }
  }

  /* ---------- 首次打开：处理 404.html 跳转过来的 ?p=work ---------- */
  var params = new URLSearchParams(location.search);
  var initial = params.get('p');
  if (initial && ROUTES[initial]) {
    params.delete('p');
    var qs = params.toString();
    try { history.replaceState({ route: initial }, '', BASE + initial + (qs ? '?' + qs : '') + location.hash); } catch (e) {}
  } else {
    initial = parsePath(location.pathname).route || DEFAULT_ROUTE;
  }

  fixLinks(document);
  go(initial, { push: false, animate: false });
  moveIndicator(true);

  /* ---------- 点击导航 ---------- */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('a[data-route]');
    if (!link) return;
    if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    e.preventDefault();
    go(link.dataset.route, { push: true });
  });

  /* 浏览器“后退/前进” */
  window.addEventListener('popstate', function () {
    go(parsePath(location.pathname).route || DEFAULT_ROUTE, { push: false });
  });

  /* 窗口大小变化、字体加载完后，重新对齐高亮块 */
  window.addEventListener('resize', function () { moveIndicator(true); });
  if (document.fonts && document.fonts.ready) {
    document.fonts.ready.then(function () { moveIndicator(true); });
  }

  /* ---------- 导航吸顶时加模糊背景 ---------- */
  function updateStuck() {
    navWrap.classList.toggle('is-stuck', sentinel.getBoundingClientRect().top < 0);
  }
  window.addEventListener('scroll', updateStuck, { passive: true });
  updateStuck();

  /* ---------- 贴纸：鼠标移上去或点击时播放动画 ---------- */
  document.querySelectorAll('.sticker').forEach(function (sticker) {
    function play() {
      sticker.classList.remove('is-playing');
      void sticker.offsetWidth;
      sticker.classList.add('is-playing');
      clearTimeout(sticker._timer);
      sticker._timer = setTimeout(function () {
        sticker.classList.remove('is-playing');
      }, 900);
    }
    sticker.addEventListener('mouseenter', play);
    sticker.addEventListener('click', play);
  });

  /* ---------- 底部：滚动到时画出箭头 ---------- */
  var footer = document.querySelector('.site-footer');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          footer.classList.add('in-view');
          io.disconnect();
        }
      });
    }, { threshold: 0.4 });
    io.observe(footer);
  } else {
    footer.classList.add('in-view');
  }

  /* ---------- 底部 Email：点击复制邮箱 ----------
     成功：文字变成 "Email copied ✓"，约 2 秒后变回
     浏览器不让复制：直接显示邮箱地址，方便手动选中复制 */
  var mailBtn = document.querySelector('.copy-email');
  if (mailBtn) {
    var mailLabel = mailBtn.querySelector('.copy-label');
    var email = mailBtn.getAttribute('data-email');
    var resetTimer = null, swapTimer = null;

    // 换文字：先淡出，量好新宽度，宽度和文字一起平滑过渡
    var setLabel = function (text, state) {
      clearTimeout(swapTimer);
      var from = mailBtn.getBoundingClientRect().width;
      mailBtn.style.width = from + 'px';
      mailBtn.classList.add('is-swapping');
      swapTimer = setTimeout(function () {
        mailLabel.textContent = text;
        mailBtn.classList.remove('is-copied', 'is-manual');
        if (state) mailBtn.classList.add(state);
        mailBtn.style.width = '';
        var to = mailBtn.getBoundingClientRect().width;
        mailBtn.style.width = from + 'px';
        void mailBtn.offsetWidth;
        mailBtn.style.width = to + 'px';
        mailBtn.classList.remove('is-swapping');
      }, 150);
    };
    var reset = function () { setLabel('Email', ''); };

    var fallbackCopy = function () {
      try {
        var ta = document.createElement('textarea');
        ta.value = email;
        ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0;';
        document.body.appendChild(ta);
        ta.select();
        var ok = document.execCommand('copy');
        document.body.removeChild(ta);
        return ok;
      } catch (e) { return false; }
    };
    var copied = function () {
      setLabel('Email copied \u2713', 'is-copied');
      clearTimeout(resetTimer);
      resetTimer = setTimeout(reset, 2000);
    };
    var manual = function () {
      setLabel(email, 'is-manual');
      // 换好文字后自动选中邮箱，按 ⌘C / Ctrl+C 就能复制
      setTimeout(function () {
        try {
          var range = document.createRange();
          range.selectNodeContents(mailLabel);
          var sel = window.getSelection();
          sel.removeAllRanges();
          sel.addRange(range);
        } catch (e) {}
      }, 200);
      clearTimeout(resetTimer);
      resetTimer = setTimeout(reset, 8000);
    };

    mailBtn.addEventListener('click', function () {
      if (mailBtn.classList.contains('is-manual')) return;   // 正在显示地址时，让用户自己选中
      if (navigator.clipboard && window.isSecureContext) {
        navigator.clipboard.writeText(email).then(copied, function () {
          fallbackCopy() ? copied() : manual();
        });
      } else {
        fallbackCopy() ? copied() : manual();
      }
    });
  }

  /* 年份自动更新 */
  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();
})();
