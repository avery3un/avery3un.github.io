/* ==========================================================
   OpenPaths
   1. work 列表卡片：指南针轨道（中间 OpenPaths 图标，四个工具图标沿外圈公转）
   2. 详情页顶部：约 16 秒一轮的广告片（乱线 → 推进 → 手机里走完整流程 → 路径汇聚 → 拉远 → logo）
   3. 详情页其余部分：problem / try it / product / pilot / financials / impact / credit
   文字都在 data/work/openpaths.js，这个文件一般不用改。
   ========================================================== */
(function () {
  'use strict';

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }
  function D() { return window.OPENPATHS || {}; }

  /* 图片：读到了淡入，读不到就藏起来（露出代码画的占位） */
  function swapImg(src, cls) {
    var i = el('img', cls);
    i.alt = '';
    i.decoding = 'async';
    i.draggable = false;
    i.addEventListener('load', function () { i.classList.add('is-loaded'); if (i.parentNode) i.parentNode.classList.add('has-img'); }, { once: true });
    i.addEventListener('error', function () { i.classList.add('is-missing'); }, { once: true });
    if (src) i.src = src;
    else i.classList.add('is-missing');   // 没有图片路径：不发请求，直接用代码画的版本
    return i;
  }

  function onVisible(node, cb, opts) {
    if (!('IntersectionObserver' in window)) { cb(true); return function () {}; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.isIntersecting, e); });
    }, opts || { threshold: 0.2 });
    io.observe(node);
    return function () { io.disconnect(); };
  }

  /* 手机屏幕里没有截图时的占位界面 */
  function mockScreen(kind) {
    var m = el('div', 'opm opm-' + kind);
    var bar = el('div', 'opm-bar');
    bar.appendChild(el('span', 'opm-logo'));
    bar.appendChild(el('span', 'opm-name', 'OpenPaths'));
    m.appendChild(bar);
    var body = el('div', 'opm-body');
    var parts = {
      welcome: ['hero', 'title', 'line', 'line short', 'cta'],
      chat: ['in', 'out', 'in', 'in short', 'out short', 'input'],
      report: ['card tall', 'chip', 'chip', 'card', 'cta'],
      resources: ['map', 'row', 'row', 'row']
    }[kind] || ['line'];
    parts.forEach(function (p) { body.appendChild(el('span', 'opm-' + p.split(' ').join(' opm-'))); });
    m.appendChild(body);
    return m;
  }

  /* 一部 CSS 画的 iPhone */
  function phone(cls) {
    var p = el('div', 'op-iphone ' + (cls || ''));
    var screen = el('div', 'op-iphone-screen');
    p.appendChild(screen);
    p.appendChild(el('span', 'op-iphone-island'));
    p.appendChild(el('span', 'op-iphone-btn b1'));
    p.appendChild(el('span', 'op-iphone-btn b2'));
    p.screen = screen;
    return p;
  }


  /* ======================================================
     1. work 列表卡片：指南针轨道
        中间 OpenPaths 图标（指针会左右摆动找方向），两圈细圆环像刻度盘，
        Figma / ChatGPT / Claude / Perplexity 沿外圈轨道顺时针公转（图标始终正立）
     ====================================================== */
  /* 品牌图标：官方 logo（Simple Icons 的官方路径；Figma 用官方五色标志），不改形状和颜色 */
  var BRAND = {
    figma: '<svg viewBox="0 0 38 57" aria-hidden="true"><path fill="#1ABCFE" d="M19 28.5a9.5 9.5 0 1 1 19 0 9.5 9.5 0 0 1-19 0z"/><path fill="#0ACF83" d="M0 47.5A9.5 9.5 0 0 1 9.5 38H19v9.5a9.5 9.5 0 1 1-19 0z"/><path fill="#FF7262" d="M19 0v19h9.5a9.5 9.5 0 1 0 0-19H19z"/><path fill="#F24E1E" d="M0 9.5A9.5 9.5 0 0 0 9.5 19H19V0H9.5A9.5 9.5 0 0 0 0 9.5z"/><path fill="#A259FF" d="M0 28.5A9.5 9.5 0 0 0 9.5 38H19V19H9.5A9.5 9.5 0 0 0 0 28.5z"/></svg>',
    openai: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#000000" d="M22.2819 9.8211a5.9847 5.9847 0 0 0-.5157-4.9108 6.0462 6.0462 0 0 0-6.5098-2.9A6.0651 6.0651 0 0 0 4.9807 4.1818a5.9847 5.9847 0 0 0-3.9977 2.9 6.0462 6.0462 0 0 0 .7427 7.0966 5.98 5.98 0 0 0 .511 4.9107 6.051 6.051 0 0 0 6.5146 2.9001A5.9847 5.9847 0 0 0 13.2599 24a6.0557 6.0557 0 0 0 5.7718-4.2058 5.9894 5.9894 0 0 0 3.9977-2.9001 6.0557 6.0557 0 0 0-.7475-7.0729zm-9.022 12.6081a4.4755 4.4755 0 0 1-2.8764-1.0408l.1419-.0804 4.7783-2.7582a.7948.7948 0 0 0 .3927-.6813v-6.7369l2.02 1.1686a.071.071 0 0 1 .038.052v5.5826a4.504 4.504 0 0 1-4.4945 4.4944zm-9.6607-4.1254a4.4708 4.4708 0 0 1-.5346-3.0137l.142.0852 4.783 2.7582a.7712.7712 0 0 0 .7806 0l5.8428-3.3685v2.3324a.0804.0804 0 0 1-.0332.0615L9.74 19.9502a4.4992 4.4992 0 0 1-6.1408-1.6464zM2.3408 7.8956a4.485 4.485 0 0 1 2.3655-1.9728V11.6a.7664.7664 0 0 0 .3879.6765l5.8144 3.3543-2.0201 1.1685a.0757.0757 0 0 1-.071 0l-4.8303-2.7865A4.504 4.504 0 0 1 2.3408 7.872zm16.5963 3.8558L13.1038 8.364 15.1192 7.2a.0757.0757 0 0 1 .071 0l4.8303 2.7913a4.4944 4.4944 0 0 1-.6765 8.1042v-5.6772a.79.79 0 0 0-.407-.667zm2.0107-3.0231l-.142-.0852-4.7735-2.7818a.7759.7759 0 0 0-.7854 0L9.409 9.2297V6.8974a.0662.0662 0 0 1 .0284-.0615l4.8303-2.7866a4.4992 4.4992 0 0 1 6.6802 4.66zM8.3065 12.863l-2.02-1.1638a.0804.0804 0 0 1-.038-.0567V6.0742a4.4992 4.4992 0 0 1 7.3757-3.4537l-.142.0805L8.704 5.459a.7948.7948 0 0 0-.3927.6813zm1.0976-2.3654l2.602-1.4998 2.6069 1.4998v2.9994l-2.5974 1.4997-2.6067-1.4997Z"/></svg>',
    claude: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#D97757" d="m4.7144 15.9555 4.7174-2.6471.079-.2307-.079-.1275h-.2307l-.7893-.0486-2.6956-.0729-2.3375-.0971-2.2646-.1214-.5707-.1215-.5343-.7042.0546-.3522.4797-.3218.686.0608 1.5179.1032 2.2767.1578 1.6514.0972 2.4468.255h.3886l.0546-.1579-.1336-.0971-.1032-.0972L6.973 9.8356l-2.55-1.6879-1.3356-.9714-.7225-.4918-.3643-.4614-.1578-1.0078.6557-.7225.8803.0607.2246.0607.8925.686 1.9064 1.4754 2.4893 1.8336.3643.3035.1457-.1032.0182-.0728-.164-.2733-1.3539-2.4467-1.445-2.4893-.6435-1.032-.17-.6194c-.0607-.255-.1032-.4674-.1032-.7285L6.287.1335 6.6997 0l.9957.1336.419.3642.6192 1.4147 1.0018 2.2282 1.5543 3.0296.4553.8985.2429.8318.091.255h.1579v-.1457l.1275-1.706.2368-2.0947.2307-2.6957.0789-.7589.3764-.9107.7468-.4918.5828.2793.4797.686-.0668.4433-.2853 1.8517-.5586 2.9021-.3643 1.9429h.2125l.2429-.2429.9835-1.3053 1.6514-2.0643.7286-.8196.85-.9046.5464-.4311h1.0321l.759 1.1293-.34 1.1657-1.0625 1.3478-.8804 1.1414-1.2628 1.7-.7893 1.36.0729.1093.1882-.0183 2.8535-.607 1.5421-.2794 1.8396-.3157.8318.3886.091.3946-.3278.8075-1.967.4857-2.3072.4614-3.4364.8136-.0425.0304.0486.0607 1.5482.1457.6618.0364h1.621l3.0175.2247.7892.522.4736.6376-.079.4857-1.2142.6193-1.6393-.3886-3.825-.9107-1.3113-.3279h-.1822v.1093l1.0929 1.0686 2.0035 1.8092 2.5075 2.3314.1275.5768-.3218.4554-.34-.0486-2.2039-1.6575-.85-.7468-1.9246-1.621h-.1275v.17l.4432.6496 2.3436 3.5214.1214 1.0807-.17.3521-.6071.2125-.6679-.1214-1.3721-1.9246L14.38 17.959l-1.1414-1.9428-.1397.079-.674 7.2552-.3156.3703-.7286.2793-.6071-.4614-.3218-.7468.3218-1.4753.3886-1.9246.3157-1.53.2853-1.9004.17-.6314-.0121-.0425-.1397.0182-1.4328 1.9672-2.1796 2.9446-1.7243 1.8456-.4128.164-.7164-.3704.0667-.6618.4008-.5889 2.386-3.0357 1.4389-1.882.929-1.0868-.0062-.1579h-.0546l-6.3385 4.1164-1.1293.1457-.4857-.4554.0608-.7467.2307-.2429 1.9064-1.3114Z"/></svg>',
    perplexity: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#1FB8CD" d="M22.3977 7.0896h-2.3106V.0676l-7.5094 6.3542V.1577h-1.1554v6.1966L4.4904 0v7.0896H1.6023v10.3976h2.8882V24l6.932-6.3591v6.2005h1.1554v-6.0469l6.9318 6.1807v-6.4879h2.8882V7.0896zm-3.4657-4.531v4.531h-5.355l5.355-4.531zm-13.2862.0676 4.8691 4.4634H5.6458V2.6262zM2.7576 16.332V8.245h7.8476l-6.1149 6.1147v1.9723H2.7576zm2.8882 5.0404v-3.8852h.0001v-2.6488l5.7763-5.7764v7.0111l-5.7764 5.2993zm12.7086.0248-5.7766-5.1509V9.0618l5.7766 5.7766v6.5588zm2.8882-5.0652h-1.733v-1.9723L13.3948 8.245h7.8478v8.087z"/></svg>',
    // OpenPaths：和原型里的 logo 一样的指南针（没有 logo.png 时用）
    openpaths: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88z"/></svg>'
  };

  function appIcon(name, logoSrc) {
    var tile = el('div', 'app-icon app-' + name);
    tile.innerHTML = BRAND[name] || '';
    if (name === 'openpaths' && logoSrc) {
      var im = el('img', 'app-logo');
      im.alt = '';
      im.addEventListener('load', function () { im.classList.add('is-loaded'); tile.classList.add('has-logo'); }, { once: true });
      im.src = logoSrc;
      tile.appendChild(im);
    }
    return tile;
  }

  /* 尺寸都以卡片宽度的 % 计（卡片高 = 71.43） */
  var ORB = {
    cx: 50, cy: 35.71,
    inner: 15,           // 内圈半径
    outer: 26,           // 外圈（轨道）半径
    lap: 24, lapHover: 6,          // 公转一圈的秒数：平时 / 悬停
    dotLap: 40,                    // 内圈发光点一圈的秒数
    swing: 12, swingPeriod: 6      // 指针摆动幅度（°）、一个来回的秒数（每次摆动约 3 秒）
  };

  function mountOrbit(card) {
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }
    card.classList.add('is-orbit');
    var root = el('div', 'wc-scene orb');

    // 两圈圆环 + 发光点
    var rings = svg('svg', { class: 'orb-rings', viewBox: '0 0 100 71.43', 'aria-hidden': 'true' });
    var r1 = svg('circle', { class: 'orb-ring is-inner', cx: ORB.cx, cy: ORB.cy, r: ORB.inner, pathLength: 1 });
    var r2 = svg('circle', { class: 'orb-ring is-outer', cx: ORB.cx, cy: ORB.cy, r: ORB.outer, pathLength: 1 });
    var glow = svg('g', { class: 'orb-dot' });
    glow.appendChild(svg('circle', { r: 1.3, class: 'orb-dot-halo' }));
    glow.appendChild(svg('circle', { r: .42, class: 'orb-dot-core' }));
    rings.appendChild(r1); rings.appendChild(r2); rings.appendChild(glow);
    root.appendChild(rings);

    // 波纹
    var ripple = el('span', 'orb-ripple');
    root.appendChild(ripple);

    // 中间图标：渐变底 + 指南针（指针单独一层，可以摆动）
    var center = el('div', 'orb-center');
    var tile = el('div', 'app-icon app-openpaths');
    tile.innerHTML = '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">' +
      '<circle cx="12" cy="12" r="10"/><g class="orb-needle"><path d="M16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88z"/></g></svg>';
    center.appendChild(tile);
    root.appendChild(center);
    var needle = tile.querySelector('.orb-needle');

    // 4 个工具图标
    var tools = ['figma', 'openai', 'claude', 'perplexity'].map(function (k, i) {
      var wrap = el('div', 'orb-tool orb-' + k);
      var inner = el('div', 'orb-tool-inner');
      inner.appendChild(appIcon(k));
      wrap.appendChild(inner);
      root.appendChild(wrap);
      return { el: wrap, base: -45 + i * 90 };      // 均匀分布，从右上开始
    });
    card.appendChild(root);

    function place(angle, introT) {
      tools.forEach(function (t, i) {
        // 开场：从中心沿轨道依次飞出（每个晚 0.12 秒，0.6 秒到位，带一点回弹）
        var p = introT == null ? 1 : Math.max(0, Math.min(1, (introT - 0.3 - i * 0.12) / 0.6));
        var e = p === 1 ? 1 : 1 + 2.2 * Math.pow(p - 1, 3) + 1.2 * Math.pow(p - 1, 2);
        var a = (t.base + angle - (1 - p) * 70) * Math.PI / 180;     // 飞出时顺着轨道转进来
        var r = ORB.outer * e;
        t.el.style.transform = 'translate(' + (Math.cos(a) * r).toFixed(3) + 'cqw,' + (Math.sin(a) * r).toFixed(3) + 'cqw)';
        t.el.style.opacity = Math.min(1, p * 2.5).toFixed(3);
      });
    }
    function placeDot(angle) {
      var a = angle * Math.PI / 180;
      glow.setAttribute('transform', 'translate(' + (ORB.cx + Math.cos(a) * ORB.inner).toFixed(3) + ' ' + (ORB.cy + Math.sin(a) * ORB.inner).toFixed(3) + ')');
    }

    /* --- 减少动态效果：静止排布 --- */
    if (reduceMotion.matches) {
      root.classList.add('is-in', 'is-static');
      place(0, null);
      placeDot(-90);
      return null;
    }

    var angle = 0, dotAngle = -90, speed = 360 / ORB.lap, target = speed;
    var swingT = 0, hold = 0, lastSin = 0, needleA = 0;
    var introStart = null, raf = null, last = 0, visible = false, hovering = false;
    place(0, 0);

    function frame(now) {
      raf = null;
      var dt = last ? Math.min(0.1, (now - last) / 1000) : 0;
      last = now;
      if (introStart == null) introStart = now;
      var introT = (now - introStart) / 1000;

      // 公转：速度平滑过渡（悬停加速 / 移开恢复）
      speed += (target - speed) * Math.min(1, dt * 2.5);
      if (introT > 1.2) angle = (angle + speed * dt) % 360;
      place(angle, introT < 1.5 ? introT : null);
      dotAngle = (dotAngle + 360 / ORB.dotLap * dt) % 360;
      placeDot(dotAngle);

      // 指针：平时左右摆动找方向（偶尔停顿），悬停时稳定指向正上方
      var want;
      if (hovering) want = -45;          // 指针图形本身是斜的（和 logo 一样指向右上），转 -45° 才是正上方
      else {
        if (hold > 0) hold -= dt; else swingT += dt;
        var s = Math.sin(swingT / ORB.swingPeriod * Math.PI * 2);
        if (hold <= 0 && (s > 0) !== (lastSin > 0) && Math.random() < 0.4) hold = 0.6 + Math.random() * 0.8;
        lastSin = s;
        want = ORB.swing * s;
      }
      needleA += (want - needleA) * Math.min(1, dt * (hovering ? 6 : 10));
      needle.setAttribute('transform', 'rotate(' + needleA.toFixed(2) + ' 12 12)');

      if (visible) raf = requestAnimationFrame(frame);
    }
    function run() { if (!raf) { last = 0; raf = requestAnimationFrame(frame); } }
    function halt() { if (raf) cancelAnimationFrame(raf); raf = null; }

    function enter() { hovering = true; target = 360 / ORB.lapHover; }
    function leave() { hovering = false; target = 360 / ORB.lap; }
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);

    var stop = onVisible(card, function (v) {
      visible = v;
      root.classList.toggle('is-paused', !v);
      if (v) { root.classList.add('is-in'); run(); } else halt();      // is-in：开场（只在第一次进入时播放）
    }, { threshold: 0.25 });

    return function () {
      visible = false; halt(); stop();
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
    };
  }


  /* ======================================================
     2. 详情页顶部：自动循环的广告片（约 16 秒一轮）
        乱线（迷茫）→ 推进到手机 → 手机里走完整流程（欢迎页 → 邮箱 → 名字 → 聊天 + 资源卡片）
        → 路径理顺汇聚到手机 → 拉远、光点流向手机 → logo → 路径重新变乱、循环
        手机按“推进后的大小”原生渲染，开场时只是缩小显示 → 文字和截图始终清晰；
        推进时只放大、模糊背景路径
     ====================================================== */
  var SCREEN_W = 390, SCREEN_H = 844;
  /* 截图上真实按钮的位置（原型里的 px） */
  var FLOW = {
    welcomeScroll: 1018 - SCREEN_H,
    accessBtn:  { x: 195, y: 846 - (1018 - SCREEN_H) },   // 滑到底部后的位置
    emailBox:   { x: 48, y: 435, w: 294, h: 36, pad: 17 },
    sendBtn:    { x: 195, y: 617 },
    skipBtn:    { x: 195, y: 584 },
    starter:    { x: 195, y: 391 },
    chatBox:    { x: 28, y: 672, w: 278, h: 40, pad: 12 },
    chatSend:   { x: 350, y: 700 }
  };
  /* 时间线（秒）：一轮约 16 秒 */
  var T = {
    zoomIn: 1.5,                       // 开场“迷茫”停 1.5 秒，然后推进 1 秒
    scroll: 2.7,
    tapAccess: 3.1, goLogin: 3.9,      // 点击 → 约 0.8 秒后切换（切换动画 0.35 秒）
    typeStart: 4.1, typeChar: 0.045,   // 每个字约 45ms
    filled: 4.75,
    tapSend: 4.9, goName: 5.7,
    tapSkip: 5.9, goChat: 6.7,         // 进入聊天：路径开始松开、变平滑
    tapStarter: 6.9, starterText: 7.2,
    tapChatSend: 7.6, userMsg: 7.8, aiTyping: 8.0, ai1: 8.5, ai2: 9.0,
    card: 9.5,                         // 资源卡片：路径汇聚到手机、变亮、光晕（停 1.5 秒）
    zoomOut: 11.0,                     // 拉远 1 秒，光点沿路径流向手机
    logoIn: 12.1, logoOut: 14.0,       // logo 停留约 1.5 秒
    untangle: 14.3,                    // 手机画面回到首页，路径平滑地重新变乱
    loop: 16.0
  };

  function screenPage(src, cls) {
    var p = el('div', 'ops-page ' + (cls || ''));
    p.appendChild(swapImg(src, 'ops-img'));
    return p;
  }

  function buildPhoneScreens(screen, s, chatData) {
    var stage = el('div', 'ops-stage');
    var order = ['welcome', 'login', 'name', 'chat', 'resources'];
    var pages = {};
    order.forEach(function (k, i) { pages[k] = screenPage(s[k], i ? 'is-next' : 'is-current'); });
    var filled = swapImg(s.loginFilled, 'ops-img ops-filled');
    pages.login.appendChild(filled);

    function field(box, cls) {
      var f = el('div', 'ops-field ' + cls);
      f.style.left = box.x + 'px'; f.style.top = box.y + 'px';
      f.style.width = box.w + 'px'; f.style.height = box.h + 'px';
      f.style.paddingLeft = box.pad + 'px';
      var t = el('span', 'ops-field-text');
      f.appendChild(t);
      f.appendChild(el('i', 'ops-caret'));
      f.text = t;
      return f;
    }
    var email = field(FLOW.emailBox, 'is-email');
    pages.login.appendChild(email);
    var chatField = field(FLOW.chatBox, 'is-chat');
    pages.chat.appendChild(chatField);

    // 聊天对话（照原型的气泡样式画）：盖在截图的聊天区域上
    var conv = el('div', 'cv');
    var greet = el('div', 'cv-greet');
    greet.style.backgroundImage = 'url("' + s.chat + '")';
    conv.appendChild(greet);
    function aiRow(child) {
      var r = el('div', 'cv-row is-ai');
      var av = el('span', 'cv-av');
      av.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8V4H8"/><rect width="16" height="12" x="4" y="8" rx="2"/><path d="M2 14h2M20 14h2M15 13v2M9 13v2"/></svg>';
      r.appendChild(av);
      r.appendChild(child);
      return r;
    }
    var userRow = el('div', 'cv-row is-user');
    userRow.appendChild(el('div', 'cv-bubble is-user', chatData.starter));
    var dots = el('div', 'cv-bubble is-ai cv-dots');
    dots.innerHTML = '<i></i><i></i><i></i>';
    var typing = aiRow(dots);
    var ai = (chatData.replies || []).map(function (txt) { return aiRow(el('div', 'cv-bubble is-ai', txt)); });
    var rc = chatData.card || {};
    var cardEl = el('div', 'cv-card');
    cardEl.appendChild(el('p', 'cv-card-tag', rc.tag || 'Recommended for you'));
    cardEl.appendChild(el('p', 'cv-card-name', rc.name));
    cardEl.appendChild(el('p', 'cv-card-meta', rc.meta));
    cardEl.appendChild(el('p', 'cv-card-link', rc.link));
    [userRow, typing].concat(ai, [cardEl]).forEach(function (n) { conv.appendChild(n); });
    pages.chat.appendChild(conv);

    order.forEach(function (k) { stage.appendChild(pages[k]); });
    var tap = el('span', 'ops-tap');
    stage.appendChild(tap);
    screen.appendChild(stage);

    function fit() { var w = screen.clientWidth; if (w) stage.style.setProperty('--s', w / SCREEN_W); }
    fit();
    var ro = 'ResizeObserver' in window ? new ResizeObserver(fit) : null;
    if (ro) ro.observe(screen); else window.addEventListener('resize', fit);

    function show(n, on) { n.classList.toggle('is-on', on); }
    var api = {
      go: function (name) {
        var idx = order.indexOf(name);
        order.forEach(function (k, i) {
          pages[k].classList.toggle('is-current', i === idx);
          pages[k].classList.toggle('is-prev', i < idx);
          pages[k].classList.toggle('is-next', i > idx);
        });
      },
      scrollWelcome: function (on) { pages.welcome.classList.toggle('is-scrolled', on); },
      tapAt: function (pt) {
        tap.style.left = pt.x + 'px'; tap.style.top = pt.y + 'px';
        tap.classList.remove('is-on'); void tap.offsetWidth; tap.classList.add('is-on');
      },
      type: function (text, n) { show(email, true); email.text.textContent = text.slice(0, n); },
      emailDone: function () { show(filled, true); show(email, false); },
      chatText: function (text) { chatField.text.textContent = text; show(chatField, true); },
      userMsg: function () { show(chatField, false); chatField.text.textContent = ''; show(conv, true); show(userRow, true); },
      aiTyping: function (on) { show(typing, on); },
      aiMsg: function (i) { if (ai[i]) show(ai[i], true); },
      card: function () { show(cardEl, true); },
      reset: function () {
        [filled, email, chatField, conv, userRow, typing, cardEl].concat(ai).forEach(function (n) { show(n, false); });
        email.text.textContent = ''; chatField.text.textContent = '';
        tap.classList.remove('is-on');
        api.scrollWelcome(false);
        api.go('welcome');
      },
      destroy: function () { if (ro) ro.disconnect(); else window.removeEventListener('resize', fit); }
    };
    return api;
  }

  /* ---------- 背景：汇聚的路径 ----------
     每条路径从画面边缘出发、终点在手机。三种状态之间连续变形：
       calm = 0 乱线（互相交缠、慢慢扭动）→ 0.55 松开变平滑 → 1 理顺汇聚到手机 */
  var PATHS = [
    { from: [-4, 8],    bend: [8, -6],  knots: [[14, 22], [-18, 8], [16, -14]] },
    { from: [104, 6],   bend: [-6, 8],  knots: [[-16, 14], [12, 18], [-10, -16]] },
    { from: [-4, 64],   bend: [10, 4],  knots: [[18, -20], [-6, 16], [14, 10]] },
    { from: [104, 68],  bend: [-8, -6], knots: [[-20, -12], [10, -18], [-14, 12]] },
    { from: [30, 75],   bend: [-12, 0], knots: [[-16, -10], [22, -8], [-12, -6]] },
    { from: [72, -4],   bend: [10, 2],  knots: [[12, 16], [-22, 6], [10, 14]] }
  ];
  var CENTER = [50, 35.71];

  function lerp(a, b, k) { return a + (b - a) * k; }
  function pathD(pts) {                 // Catmull-Rom → 三次贝塞尔，经过每个点的平滑曲线
    var d = 'M' + pts[0][0].toFixed(2) + ' ' + pts[0][1].toFixed(2);
    for (var i = 0; i < pts.length - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      d += ' C' + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(2) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(2) +
           ' ' + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(2) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(2) +
           ' ' + p2[0].toFixed(2) + ' ' + p2[1].toFixed(2);
    }
    return d;
  }
  function pathPoints(p, calm, t, idx) {
    var pts = [], n = p.knots.length + 1;
    for (var i = 0; i <= n; i++) {
      var k = i / n;
      // 汇聚时的平滑路线：从起点微微弯向手机
      var bx = lerp(p.from[0], CENTER[0], k) + p.bend[0] * Math.sin(Math.PI * k) * (1 - calm * .6);
      var by = lerp(p.from[1], CENTER[1], k) + p.bend[1] * Math.sin(Math.PI * k) * (1 - calm * .6);
      if (i > 0 && i < n) {
        var kn = p.knots[i - 1], mess = Math.pow(1 - calm, 1.4);
        var wob = 3.2 * mess;
        bx += kn[0] * mess + Math.sin(t * .55 + idx * 1.7 + i * 2.1) * wob;
        by += kn[1] * mess + Math.cos(t * .5 + idx * 2.3 + i * 1.3) * wob;
      }
      pts.push([bx, by]);
    }
    return pts;
  }

  /* 广告片场景。opts.onScene(i) 在字幕切换时调用；返回控制接口 */
  function mountAd(card, opts) {
    opts = opts || {};
    var d = D(), a = d.assets || {}, s = d.screens || {}, ad = d.ad || {};
    var pos = d.phoneStart || { x: 50, y: 50, w: 15 };
    var ZW = 28.6;                                    // 推进后手机的宽度（卡片宽度的 %）
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) { var n = document.createElementNS(NS, tag); for (var k in attrs) n.setAttribute(k, attrs[k]); return n; }

    var root = el('div', 'wc-scene oz');
    root.style.setProperty('--px', pos.x);
    root.style.setProperty('--py', pos.y);
    root.style.setProperty('--pw', pos.w);
    root.style.setProperty('--zw', ZW);
    root.style.setProperty('--tilt', '0deg');

    // 背景路径（推进时跟着放大 + 模糊；手机不模糊）
    var cam = el('div', 'oz-cam');
    var scene = el('div', 'oz-scene');
    var paths = svg('svg', { class: 'oz-paths', viewBox: '0 0 100 71.43', preserveAspectRatio: 'none', 'aria-hidden': 'true' });
    var lines = PATHS.map(function () { var l = svg('path', { class: 'oz-path' }); paths.appendChild(l); return l; });
    var sparks = PATHS.map(function () { var c = svg('circle', { class: 'oz-spark', r: .55 }); paths.appendChild(c); return c; });
    scene.appendChild(paths);
    cam.appendChild(scene);
    root.appendChild(cam);
    root.appendChild(el('div', 'oz-halo'));          // 手机后方的蓝绿光晕
    root.appendChild(el('div', 'oz-grain'));         // 颗粒 + 暗角

    var ip = phone('oz-phone');
    var screens = buildPhoneScreens(ip.screen, s, ad.chat || {});
    root.appendChild(ip);

    var end = el('div', 'ad-end');
    end.appendChild(appIcon('openpaths', a.logo));
    end.appendChild(el('p', 'ad-end-name', d.title || 'OpenPaths'));
    end.appendChild(el('p', 'ad-end-tag', d.tagline || ''));
    root.appendChild(end);
    card.appendChild(root);

    // 线宽 1.5px、虚线 3px / 5px（按卡片实际宽度换算成 SVG 单位）
    function fitStroke() {
      var u = 100 / (card.clientWidth || 880);
      lines.forEach(function (l) {
        l.setAttribute('stroke-width', (1.5 * u).toFixed(4));
        l.setAttribute('stroke-dasharray', (3 * u).toFixed(4) + ' ' + (5 * u).toFixed(4));
      });
      root.style.setProperty('--dash', (8 * u).toFixed(4));
    }
    fitStroke();
    window.addEventListener('resize', fitStroke);

    var email = ad.email || 'you@tufts.edu';
    var chat = ad.chat || {};
    var scenes = ad.scenes || [];
    function zoom(on) { root.classList.toggle('is-zoomed', on); }
    function logo(on) { root.classList.toggle('is-end', on); }

    var events = [
      [T.zoomIn,      function () { zoom(true); }],
      [T.scroll,      function () { screens.scrollWelcome(true); }],
      [T.tapAccess,   function () { screens.tapAt(FLOW.accessBtn); }],
      [T.goLogin,     function () { screens.go('login'); }],
      [T.filled,      function () { screens.emailDone(); }],
      [T.tapSend,     function () { screens.tapAt(FLOW.sendBtn); }],
      [T.goName,      function () { screens.go('name'); }],
      [T.tapSkip,     function () { screens.tapAt(FLOW.skipBtn); }],
      [T.goChat,      function () { screens.go('chat'); }],
      [T.tapStarter,  function () { screens.tapAt(FLOW.starter); }],
      [T.starterText, function () { screens.chatText(chat.starter || ''); }],
      [T.tapChatSend, function () { screens.tapAt(FLOW.chatSend); }],
      [T.userMsg,     function () { screens.userMsg(); }],
      [T.aiTyping,    function () { screens.aiTyping(true); }],
      [T.ai1,         function () { screens.aiTyping(false); screens.aiMsg(0); }],
      [T.ai2,         function () { screens.aiMsg(1); }],
      [T.card,        function () { screens.card(); }],
      [T.zoomOut,     function () { zoom(false); }],
      [T.logoIn,      function () { logo(true); }],
      [T.logoOut,     function () { logo(false); }],
      [T.untangle,    function () { screens.reset(); }]
    ];

    /* 路径状态随时间变化（不是事件，方便跳转） */
    function calmTarget(t) {
      if (t >= T.card && t < T.untangle) return 1;
      if (t >= T.goChat && t < T.card) return .55;
      return 0;
    }
    function calmRate(target, cur) {
      if (target === 1) return 7;                       // 资源卡片：快速理顺
      if (target > cur) return .9;                      // 聊天中：慢慢松开
      return 1.3;                                       // 循环：平滑地重新变乱
    }

    var elapsed = 0, next = 0, last = 0, raf = null, visible = false, playing = true, sceneIdx = -1;
    var calm = 0, clock = 0;
    function sceneAt(t) { var i = 0; for (var k = 0; k < scenes.length; k++) if (t >= scenes[k].at) i = k; return i; }
    function updateScene() {
      var i = sceneAt(elapsed);
      if (i !== sceneIdx) { sceneIdx = i; if (opts.onScene) opts.onScene(i, scenes[i]); }
    }
    function drawPaths() {
      var bright = elapsed >= T.card && elapsed < T.untangle;
      root.classList.toggle('is-bright', bright);
      var flowing = elapsed >= T.zoomOut && elapsed < T.untangle;
      PATHS.forEach(function (p, i) {
        lines[i].setAttribute('d', pathD(pathPoints(p, calm, clock, i)));
        if (flowing) {
          var len = lines[i].getTotalLength();
          var k = ((clock * .55 + i * .17) % 1);
          var pt = lines[i].getPointAtLength(len * k);
          sparks[i].setAttribute('cx', pt.x.toFixed(2));
          sparks[i].setAttribute('cy', pt.y.toFixed(2));
          sparks[i].style.opacity = (Math.sin(Math.PI * k) * .95).toFixed(3);
        } else sparks[i].style.opacity = 0;
      });
    }
    function resetAll() { screens.reset(); zoom(false); logo(false); next = 0; }
    function step(dt) {
      while (next < events.length && elapsed >= events[next][0]) { events[next][1](); next++; }
      if (elapsed >= T.typeStart && elapsed < T.filled) {
        screens.type(email, Math.min(email.length, Math.floor((elapsed - T.typeStart) / T.typeChar) + 1));
      }
      var tg = calmTarget(elapsed);
      calm = dt == null ? tg : calm + (tg - calm) * Math.min(1, dt * calmRate(tg, calm));
      drawPaths();
      updateScene();
    }
    function frame(now) {
      raf = null;
      var dt = last ? Math.min(1, (now - last) / 1000) : 0;
      last = now;
      elapsed += dt;
      clock += dt;
      if (elapsed >= T.loop) { elapsed -= T.loop; resetAll(); }
      step(dt);
      if (visible && playing) raf = requestAnimationFrame(frame);
    }
    function run() { if (!raf && visible && playing) { last = 0; raf = requestAnimationFrame(frame); } }
    function halt() { if (raf) cancelAnimationFrame(raf); raf = null; }

    function seek(t) {
      root.classList.add('is-instant');
      resetAll();
      elapsed = t;
      step(null);
      void root.offsetWidth;
      requestAnimationFrame(function () { root.classList.remove('is-instant'); });
    }
    root.opSeek = seek;

    var cleanups = [screens.destroy, function () { window.removeEventListener('resize', fitStroke); }];
    if (reduceMotion.matches) {
      // 减少动态效果：第 ④ 幕的静态画面（路径已汇聚、手机显示资源卡片）
      root.classList.add('is-static');
      seek(T.card + 0.6);
      return { destroy: function () { cleanups.forEach(function (fn) { fn(); }); }, play: function () {}, pause: function () {}, seekScene: function () {}, isPlaying: function () { return false; }, scenes: scenes };
    }
    step(null);
    cleanups.push(onVisible(card, function (v) {
      visible = v;
      if (v) run(); else halt();
    }, { threshold: 0.15 }));

    return {
      scenes: scenes,
      play: function () { playing = true; root.classList.remove('is-paused'); run(); },
      pause: function () { playing = false; root.classList.add('is-paused'); halt(); },
      isPlaying: function () { return playing; },
      seekScene: function (i) { if (scenes[i]) seek(scenes[i].at + 0.001); },
      destroy: function () { visible = false; halt(); cleanups.forEach(function (fn) { fn(); }); }
    };
  }


  /* ======================================================
     3. 详情页
     ====================================================== */
  function section(cls, label) {
    var s = el('section', 'opc-sec ' + cls);
    if (label) {
      var h = el('h3', 'opc-label');
      h.appendChild(el('span', 'opc-dot'));
      h.appendChild(document.createTextNode(label));
      s.appendChild(h);
    }
    return s;
  }
  function reveal(node, i) {
    node.setAttribute('data-reveal', '');
    if (i != null) node.style.setProperty('--i', i);
    return node;
  }
  function stat(s) {
    var w = reveal(el('div', 'opc-stat'));
    var n = el('p', 'opc-stat-num');
    var v = el('span', null, '0');
    v.setAttribute('data-count', s.value);
    n.appendChild(v);
    if (s.suffix) n.appendChild(el('span', 'opc-stat-suffix', s.suffix));
    w.appendChild(n);
    w.appendChild(el('p', 'opc-stat-label', s.label));
    return w;
  }
  function fmt(n) { return Math.round(n).toLocaleString('en-US'); }

  /* --- ① 开头：广告片 + 字幕 + 暂停/播放 + 进度点 + 原型链接 --- */
  function buildIntro(root, d, cleanups) {
    var back = el('a', 'case-back', '← all work');
    back.href = 'work';
    back.setAttribute('data-route', 'work');
    root.appendChild(back);

    var hero = el('div', 'play-card wc opc-hero');
    root.appendChild(hero);

    var bar = el('div', 'ad-bar');
    var cap = el('p', 'ad-cap');
    cap.setAttribute('aria-live', 'polite');
    var row = el('div', 'ad-ctrl');
    var btn = el('button', 'ad-btn');
    btn.type = 'button';
    var dotsWrap = el('div', 'ad-dots');
    var link = el('a', 'ad-link', ((d.prototype || {}).label) || 'try the live prototype ↗');
    link.href = (d.prototype || {}).url || '#';
    link.target = '_blank';
    link.rel = 'noopener';
    row.appendChild(btn);
    row.appendChild(dotsWrap);
    row.appendChild(link);
    bar.appendChild(cap);
    bar.appendChild(row);
    root.appendChild(bar);

    var dots = [];
    var ad = mountAd(hero, {
      onScene: function (i, sc) {
        cap.classList.remove('is-in');
        void cap.offsetWidth;
        cap.textContent = sc ? sc.caption : '';
        cap.classList.add('is-in');
        dots.forEach(function (dd, k) { dd.classList.toggle('is-on', k === i); });
      }
    });
    ad.scenes.forEach(function (sc, i) {
      var dd = el('button', 'ad-dot' + (i ? '' : ' is-on'));
      dd.type = 'button';
      dd.setAttribute('aria-label', 'Jump to: ' + sc.caption);
      dd.addEventListener('click', function () { ad.seekScene(i); });
      dotsWrap.appendChild(dd);
      dots.push(dd);
    });
    if (!cap.textContent && ad.scenes[0]) { cap.textContent = ad.scenes[0].caption; cap.classList.add('is-in'); }
    var PAUSE = '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4" y="3" width="2.6" height="10" rx="1"/><rect x="9.4" y="3" width="2.6" height="10" rx="1"/></svg>';
    var PLAY = '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M5 3.2v9.6L12.8 8z"/></svg>';
    function syncBtn() {
      var on = ad.isPlaying();
      btn.innerHTML = on ? PAUSE : PLAY;
      btn.setAttribute('aria-label', on ? 'Pause' : 'Play');
    }
    btn.addEventListener('click', function () { if (ad.isPlaying()) ad.pause(); else ad.play(); syncBtn(); });
    if (reduceMotion.matches) btn.hidden = true;
    syncBtn();
    cleanups.push(ad.destroy);

    var head = el('header', 'opc-head');
    var t = el('h2', 'case-title');
    t.appendChild(swapImg((d.assets || {}).logo, 'opc-logo'));
    t.appendChild(document.createTextNode(d.title));
    head.appendChild(t);
    head.appendChild(el('p', 'opc-tagline', d.tagline));
    if (d.subline) head.appendChild(el('p', 'opc-subline', d.subline));
    root.appendChild(head);

    var facts = el('dl', 'case-facts opc-facts');
    (d.facts || []).forEach(function (f) {
      var r = el('div');
      r.appendChild(el('dt', null, f.label));
      r.appendChild(el('dd', null, f.value));
      facts.appendChild(r);
    });
    root.appendChild(facts);
  }

  /* --- ② The problem --- */
  function buildProblem(root, p) {
    var s = section('opc-problem', p.heading);
    var grid = el('div', 'opc-cards');
    p.cards.forEach(function (c, i) {
      var card = reveal(el('div', 'opc-card'), i);
      card.appendChild(el('span', 'opc-card-n', '0' + (i + 1)));
      card.appendChild(el('h4', null, c.title));
      card.appendChild(el('p', null, c.text));
      grid.appendChild(card);
    });
    s.appendChild(grid);

    var bottom = el('div', 'opc-problem-foot');
    var quotes = el('div', 'opc-quotes');
    p.quotes.forEach(function (q, i) {
      var b = reveal(el('blockquote', 'opc-quote'), i);
      b.appendChild(el('p', null, '“' + q + '”'));
      b.appendChild(el('cite', null, p.quoteBy));
      quotes.appendChild(b);
    });
    bottom.appendChild(quotes);
    bottom.appendChild(stat(p.stat));
    s.appendChild(bottom);
    root.appendChild(s);
  }

  /* --- ③ Try it：可以点的决策树（4 层 → 底部汇聚节点） --- */
  function buildTryIt(root, t) {
    var s = section('opc-try', t.heading);
    s.appendChild(el('p', 'opc-intro', t.intro));
    var box = el('div', 'opc-tree');

    // 左：树状路径（SVG）
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }
    var steps = t.steps, total = steps.length;
    var W = 320, H = 380;
    var root0 = { x: W / 2, y: 16 };
    var layerY = [82, 160, 238, 316];
    var resultPt = { x: W / 2, y: 370 };
    // 每层节点的位置
    var pos = {};
    steps.forEach(function (st, l) {
      var n = st.options.length, pad = n === 2 ? 90 : n === 3 ? 62 : 40;
      st.options.forEach(function (o, i) {
        pos[o.id] = { x: n === 1 ? W / 2 : pad + i * (W - 2 * pad) / (n - 1), y: layerY[l] };
      });
    });
    var g = svg('svg', { viewBox: '0 0 ' + W + ' ' + (H + 6), class: 'opc-tree-svg', 'aria-hidden': 'true' });
    function curve(a, b) {
      var my = (a.y + b.y) / 2;
      return 'M' + a.x + ' ' + a.y + ' C' + a.x + ' ' + my + ' ' + b.x + ' ' + my + ' ' + b.x + ' ' + b.y;
    }
    var edges = {};
    function edge(key, a, b) {
      var p = svg('path', { d: curve(a, b), class: 'opc-edge', pathLength: '1' });
      g.appendChild(p);
      edges[key] = p;
    }
    // 根 → 第 1 层；每层 → 下一层（第 1 层只有“安全”继续往下，危机选项直接连到底部）
    steps[0].options.forEach(function (o) { edge('root-' + o.id, root0, pos[o.id]); });
    for (var l = 0; l < total - 1; l++) {
      steps[l].options.forEach(function (a) {
        if (a.crisis) return;
        steps[l + 1].options.forEach(function (b) { edge(a.id + '-' + b.id, pos[a.id], pos[b.id]); });
      });
    }
    // 危机选项：从树的右侧绕到底部，不穿过中间
    steps[0].options.forEach(function (o) {
      if (!o.crisis) return;
      var a = pos[o.id], b = resultPt, cx = W + 44;
      var p = svg('path', { d: 'M' + a.x + ' ' + a.y + ' C' + cx + ' ' + (a.y + 40) + ' ' + cx + ' ' + (b.y - 10) + ' ' + b.x + ' ' + b.y, class: 'opc-edge', pathLength: '1' });
      g.appendChild(p);
      edges[o.id + '-res'] = p;
    });
    steps[total - 1].options.forEach(function (o) { edge(o.id + '-res', pos[o.id], resultPt); });

    var nodes = {};
    function node(key, x, y, label, r) {
      var gg = svg('g', { class: 'opc-node', transform: 'translate(' + x + ' ' + y + ')' });
      gg.appendChild(svg('circle', { r: r || 5 }));
      if (label) {
        var tt = svg('text', { y: 17, 'text-anchor': 'middle' });
        tt.textContent = label;
        gg.appendChild(tt);
      }
      g.appendChild(gg);
      nodes[key] = gg;
    }
    node('root', root0.x, root0.y, '', 6.5);
    steps.forEach(function (st) {
      st.options.forEach(function (o) { node(o.id, pos[o.id].x, pos[o.id].y, o.short || o.label); });
    });
    node('res', resultPt.x, resultPt.y, '', 7);
    box.appendChild(g);

    // 右：问题卡片
    var panel = el('div', 'opc-panel');
    var top = el('div', 'opc-panel-top');
    var stepEl = el('span', 'opc-step');
    var restart = el('button', 'opc-restart', 'restart');
    restart.type = 'button';
    top.appendChild(stepEl);
    top.appendChild(restart);
    panel.appendChild(top);
    var body = el('div', 'opc-panel-body');
    panel.appendChild(body);
    box.appendChild(panel);
    s.appendChild(box);
    root.appendChild(s);

    // 点亮走过的路径：picks 是已经选的选项
    function light(picks, end, cls) {
      Object.keys(edges).forEach(function (k) { edges[k].classList.remove('is-on', 'is-urgent'); });
      Object.keys(nodes).forEach(function (k) { nodes[k].classList.remove('is-on', 'is-urgent'); });
      var ek = [], nk = ['root'], prev = 'root';
      picks.forEach(function (o) { ek.push(prev + '-' + o.id); nk.push(o.id); prev = o.id; });
      if (end) { ek.push(prev + '-res'); nk.push('res'); }
      ek.forEach(function (k, i) {
        var e = edges[k];
        if (!e) return;
        e.style.setProperty('--d', (i * 0.2) + 's');
        e.classList.add('is-on');
        if (cls) e.classList.add(cls);
      });
      nk.forEach(function (k) {
        if (nodes[k]) { nodes[k].classList.add('is-on'); if (cls) nodes[k].classList.add(cls); }
      });
      void g.getBoundingClientRect();
    }

    function render(view) {
      body.classList.remove('is-in');
      body.replaceChildren(view);
      void body.offsetWidth;
      body.classList.add('is-in');
    }
    function ask(l, picks) {
      var st = steps[l];
      stepEl.textContent = 'Step ' + (l + 1) + ' of ' + total;
      light(picks);
      var v = el('div');
      v.appendChild(el('p', 'opc-q', st.question));
      var list = el('div', 'opc-opts');
      st.options.forEach(function (o) {
        var b = el('button', 'opc-opt' + (o.crisis ? ' is-urgent' : ''), o.label);
        b.type = 'button';
        b.addEventListener('click', function () {
          var next = picks.concat([o]);
          if (o.crisis) return crisis(next);
          if (l + 1 < total) ask(l + 1, next);
          else result(next);
        });
        list.appendChild(b);
      });
      v.appendChild(list);
      render(v);
    }
    // 按答案给每个资源打分，取最高的 3 张
    function pick3(picks) {
      return t.resources.map(function (r, i) {
        var sc = 0;
        picks.forEach(function (o) { sc += (r.match || {})[o.id] || 0; });
        return { r: r, sc: sc, i: i };
      }).sort(function (a, b) { return b.sc - a.sc || a.i - b.i; }).slice(0, 3).map(function (x) { return x.r; });
    }
    function result(picks) {
      stepEl.textContent = 'Your next steps';
      light(picks, true);
      var v = el('div', 'opc-results');
      pick3(picks).forEach(function (r, i) {
        var c = el('div', 'opc-result');
        c.style.setProperty('--i', i);
        c.appendChild(el('p', 'opc-result-name', r.name));
        c.appendChild(el('p', 'opc-result-text', r.text));
        v.appendChild(c);
      });
      v.appendChild(el('p', 'opc-disclaimer', t.disclaimer));
      render(v);
    }
    function crisis(picks) {
      stepEl.textContent = 'Urgent support';
      light(picks, true, 'is-urgent');
      var v = el('div', 'opc-crisis');
      v.appendChild(el('p', 'opc-crisis-head', t.crisis.text));
      render(v);
    }
    restart.addEventListener('click', function () { ask(0, []); });
    ask(0, []);
  }

  /* --- ④ The product --- */
  function buildProduct(root, p) {
    var s = section('opc-product', p.heading);
    var stage = el('div', 'opc-stage');
    var left = el('ul', 'opc-feats is-left');
    var right = el('ul', 'opc-feats is-right');
    var featEls = p.features.map(function (f) {
      var li = el('li', 'opc-feat');
      li.appendChild(el('span', 'opc-feat-dot'));
      li.appendChild(el('span', null, f.label));
      (f.side === 'right' ? right : left).appendChild(li);
      return { el: li, tabs: f.tabs };
    });
    var ip = phone('opc-phone');
    var track = el('div', 'opc-track');
    p.tabs.forEach(function (tab) {
      var slide = el('div', 'opc-slide');
      slide.appendChild(mockScreen(tab.id));
      slide.appendChild(swapImg(tab.screen, 'op-shot'));
      track.appendChild(slide);
    });
    ip.screen.appendChild(track);
    stage.appendChild(left);
    stage.appendChild(ip);
    stage.appendChild(right);
    s.appendChild(stage);

    var tabs = el('div', 'opc-tabs');
    tabs.setAttribute('role', 'tablist');
    var ind = el('span', 'opc-tab-ind');
    tabs.appendChild(ind);
    var btns = p.tabs.map(function (tab, i) {
      var b = el('button', 'opc-tab', tab.label);
      b.type = 'button';
      b.setAttribute('role', 'tab');
      b.addEventListener('click', function () { go(i); });
      tabs.appendChild(b);
      return b;
    });
    s.appendChild(tabs);
    root.appendChild(s);

    function go(i) {
      track.style.transform = 'translateX(' + (-i * 100) + '%)';
      btns.forEach(function (b, k) {
        b.classList.toggle('is-active', k === i);
        b.setAttribute('aria-selected', k === i ? 'true' : 'false');
      });
      ind.style.width = btns[i].offsetWidth + 'px';
      ind.style.transform = 'translateX(' + btns[i].offsetLeft + 'px)';
      var id = p.tabs[i].id;
      featEls.forEach(function (f) { f.el.classList.toggle('is-on', f.tabs.indexOf(id) !== -1); });
    }
    requestAnimationFrame(function () { go(0); });
    var onResize = function () { var a = btns.findIndex(function (b) { return b.classList.contains('is-active'); }); if (a >= 0) go(a); };
    window.addEventListener('resize', onResize);
    return function () { window.removeEventListener('resize', onResize); };
  }

  /* --- ⑤ Pilot --- */
  function buildPilot(root, p) {
    var s = section('opc-pilot', p.heading);
    var cols = el('div', 'opc-cols');
    [p.tested, p.learned].forEach(function (col, c) {
      var box = el('div', 'opc-col' + (c ? ' is-learned' : ''));
      box.appendChild(el('h4', null, col.title));
      var ul = el('ul');
      col.items.forEach(function (it, i) {
        var li = el('li', null, it);
        if (c) reveal(li, i);
        ul.appendChild(li);
      });
      box.appendChild(ul);
      cols.appendChild(box);
    });
    s.appendChild(cols);
    s.appendChild(stat(p.stat));
    root.appendChild(s);
  }

  /* --- ⑥ Estimated financials：极简折线图，滚到这里时从左往右画出来 --- */
  function buildFinancials(root, f) {
    var s = section('opc-fin', f.heading);
    var wrap = el('div', 'opc-fin-wrap');
    var NS = 'http://www.w3.org/2000/svg';
    function svg(tag, attrs) {
      var n = document.createElementNS(NS, tag);
      for (var k in attrs) n.setAttribute(k, attrs[k]);
      return n;
    }
    var data = f.revenue, n = data.length;
    var W = 520, H = 220, L = 14, R = 14, T = 30, B = 34;
    var max = Math.max.apply(null, data.map(function (d) { return d.value; }));
    var X = function (i) { return L + i * (W - L - R) / (n - 1); };
    var Y = function (v) { return T + (1 - v / max) * (H - T - B); };
    var pts = data.map(function (d, i) { return [X(i), Y(d.value)]; });
    var g = svg('svg', { viewBox: '0 0 ' + W + ' ' + H, class: 'opc-fin-svg', role: 'img',
      'aria-label': 'Estimated revenue: ' + data.map(function (d) { return d.year + ' ' + d.label; }).join(', ') });
    var defs = svg('defs', {});
    var grad = svg('linearGradient', { id: 'opFinGrad', x1: '0', y1: '0', x2: '1', y2: '0' });
    grad.appendChild(svg('stop', { offset: '0', 'stop-color': '#1EC8E0' }));
    grad.appendChild(svg('stop', { offset: '1', 'stop-color': '#22B573' }));
    defs.appendChild(grad);
    g.appendChild(defs);
    // 底线（唯一的坐标轴）+ 年份
    g.appendChild(svg('line', { x1: L, x2: W - R, y1: H - B, y2: H - B, class: 'opc-fin-axis' }));
    data.forEach(function (d, i) {
      var t = svg('text', { x: X(i), y: H - B + 20, 'text-anchor': i === 0 ? 'start' : i === n - 1 ? 'end' : 'middle', class: 'opc-fin-year' });
      t.textContent = d.year;
      g.appendChild(t);
    });
    // 平滑曲线
    var dStr = 'M' + pts[0][0] + ' ' + pts[0][1];
    for (var i = 0; i < n - 1; i++) {
      var p0 = pts[i - 1] || pts[i], p1 = pts[i], p2 = pts[i + 1], p3 = pts[i + 2] || p2;
      dStr += ' C' + (p1[0] + (p2[0] - p0[0]) / 6) + ' ' + (p1[1] + (p2[1] - p0[1]) / 6) + ' ' +
        (p2[0] - (p3[0] - p1[0]) / 6) + ' ' + (p2[1] - (p3[1] - p1[1]) / 6) + ' ' + p2[0] + ' ' + p2[1];
    }
    g.appendChild(svg('path', { d: dStr, class: 'opc-fin-line', pathLength: '1' }));
    // 只标起点和终点
    [0, n - 1].forEach(function (k, j) {
      var c = svg('g', { class: 'opc-fin-pt' + (j ? ' is-end' : ''), transform: 'translate(' + pts[k][0] + ' ' + pts[k][1] + ')' });
      c.appendChild(svg('circle', { r: 4.5 }));
      var t = svg('text', { y: -13, 'text-anchor': j ? 'end' : 'start', x: j ? 4 : -4 });
      t.textContent = data[k].label;
      c.appendChild(t);
      g.appendChild(c);
    });
    var chart = reveal(el('div', 'opc-fin-chart'));
    chart.appendChild(g);
    wrap.appendChild(chart);

    var side = el('ul', 'opc-fin-points');
    f.points.forEach(function (p, i) { side.appendChild(reveal(el('li', null, p), i + 2)); });
    wrap.appendChild(side);
    s.appendChild(wrap);
    if (f.source) s.appendChild(el('p', 'opc-fin-source', f.source));
    root.appendChild(s);
  }

  /* --- ⑦ Impact --- */
  function buildImpact(root, im) {
    var s = section('opc-impact', im.heading);
    var row = el('div', 'opc-goals');
    im.goals.forEach(function (g, i) {
      var st = stat(g);
      st.style.setProperty('--i', i);
      if (g.tag) st.appendChild(el('span', 'opc-sdg', g.tag));
      row.appendChild(st);
    });
    s.appendChild(row);
    s.appendChild(el('p', 'opc-note', im.note));
    root.appendChild(s);
  }

  /* --- ⑧ 结尾 --- */
  function buildCredit(root, d) {
    var s = section('opc-credit');
    s.appendChild(reveal(el('p', 'opc-credit-line', d.credit.line)));
    s.appendChild(reveal(el('p', 'opc-credit-team', d.credit.team.join(' · ')), 1));
    root.appendChild(s);
    var nav = el('nav', 'opc-pager');
    [['prev', '← previous'], ['next', 'next →']].forEach(function (k) {
      var x = d[k[0]];
      // 线上还没开放的项目（config.js 里的草稿开关）不出现在上一个/下一个里
      if (!x || (window.SITE_DRAFT && !window.SITE_DRAFT.routeVisible(x.route))) return;
      var a = el('a', 'opc-pager-link is-' + k[0]);
      a.href = x.route;
      a.setAttribute('data-route', x.route);
      a.appendChild(el('span', null, k[1]));
      a.appendChild(document.createTextNode(x.label));
      nav.appendChild(a);
    });
    // 两边都没开放时：只留一个回到 work 列表的链接
    if (!nav.children.length) {
      var back = el('a', 'opc-pager-link is-next');
      back.href = 'work';
      back.setAttribute('data-route', 'work');
      back.appendChild(el('span', null, 'back to'));
      back.appendChild(document.createTextNode('All work'));
      nav.appendChild(back);
    }
    root.appendChild(nav);
  }

  /* 滚动到时：浮现 + 数字滚动 */
  function animateIn(root) {
    var items = root.querySelectorAll('[data-reveal], .opc-tree');
    var counts = root.querySelectorAll('[data-count]');
    function count(n) {
      var target = +n.getAttribute('data-count');
      if (reduceMotion.matches) { n.textContent = fmt(target); return; }
      var t0 = null, dur = 1400;
      function f(t) {
        if (!t0) t0 = t;
        var k = Math.min(1, (t - t0) / dur);
        n.textContent = fmt(target * (1 - Math.pow(1 - k, 3)));
        if (k < 1) requestAnimationFrame(f);
      }
      requestAnimationFrame(f);
    }
    if (!('IntersectionObserver' in window)) {
      items.forEach(function (n) { n.classList.add('is-in'); });
      counts.forEach(count);
      return function () {};
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (!e.isIntersecting) return;
        e.target.classList.add('is-in');
        if (e.target.hasAttribute('data-count')) count(e.target);
        io.unobserve(e.target);
      });
    }, { threshold: 0.25, rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (n) { io.observe(n); });
    counts.forEach(function (n) { io.observe(n); });
    return function () { io.disconnect(); };
  }

  function mountCase(root) {
    var d = D();
    var cleanups = [];
    root.replaceChildren();
    buildIntro(root, d, cleanups);
    buildProblem(root, d.problem);
    buildTryIt(root, d.tryIt);
    cleanups.push(buildProduct(root, d.product));
    buildPilot(root, d.pilot);
    buildFinancials(root, d.financials);
    buildImpact(root, d.impact);
    buildCredit(root, d);
    if (window.Site && window.Site.fixLinks) window.Site.fixLinks(root);
    cleanups.push(animateIn(root));
    return function () { cleanups.forEach(function (fn) { if (fn) fn(); }); };
  }

  window.OpenPaths = { mountOrbit: mountOrbit, mountAd: mountAd, mountCase: mountCase };
})();
