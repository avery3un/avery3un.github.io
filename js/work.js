/* ==========================================================
   Work 页：三张项目封面（每张是一个代码画的小场景）
   1. OpenPaths  —— 手机样机循环播放录屏 + 聊天气泡 + 背景决策树
   2. Vice Versa —— 两列小红书风格笔记卡片，无限向上滚动 + 数据小标签
   3. TCSSA      —— 活动门票 + 后面叠着三张照片
   鼠标倾斜效果和 play 页共用（js/play.js 里的 attachTilt）
   ========================================================== */
(function () {
  'use strict';

  /* ---------- Vice Versa 的笔记卡片：图片放进 images/work/vice-versa/，在这里改文件名和标题 ----------
     img   图片路径（文件不存在时显示 color 色块）
     ratio 图片宽高比（3/4 竖图、1 方图、4/5 …）
     title 卡片上的两行小字
     likes 右下角的点赞数 */
  var VV_NOTES = [
    { img: 'images/work/vice-versa/1.jpg', color: '#F3D9D2', ratio: '3/4', title: 'a slow sunday in the city ☕️', likes: '2.1k' },
    { img: 'images/work/vice-versa/2.jpg', color: '#D8E4EE', ratio: '1/1', title: 'vice versa: east meets west', likes: '864' },
    { img: 'images/work/vice-versa/3.jpg', color: '#E7E0F1', ratio: '4/5', title: 'what we made this week ✨', likes: '1.3k' },
    { img: 'images/work/vice-versa/4.jpg', color: '#F4E7C9', ratio: '3/4', title: '周末去哪儿 | weekend picks', likes: '3.4k' },
    { img: 'images/work/vice-versa/5.jpg', color: '#D6EADF', ratio: '1/1', title: 'tiny wins, big smiles', likes: '978' },
    { img: 'images/work/vice-versa/6.jpg', color: '#F1D6E0', ratio: '4/5', title: 'behind the scenes 🎬', likes: '1.8k' }
  ];
  var VV_SPEED = [14, 9.5];   // 两列的滚动速度（cqw / 秒）；悬停时减到 30%
  var AVATAR_COLORS = ['#FFB3A7', '#9FD3E0', '#C7B8F0', '#FFD27A', '#A8DDB5', '#F6A8C0'];

  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)');

  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text != null) e.textContent = text;
    return e;
  }

  /* 图片：能读到就淡入显示，读不到就藏起来（露出后面的色块） */
  function loadImg(i) {
    var src = i.getAttribute('data-src');
    if (!src) return;
    i.decoding = 'async';
    i.draggable = false;
    i.addEventListener('load', function () { i.classList.add('is-loaded'); }, { once: true });
    i.addEventListener('error', function () { i.classList.add('is-missing'); }, { once: true });
    i.src = src;
  }

  /* 只在封面出现在屏幕里时才动（省电） */
  function watchVisible(node, cb) {
    if (!('IntersectionObserver' in window)) { cb(true); return function () {}; }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) { cb(e.isIntersecting); });
    }, { rootMargin: '120px' });
    io.observe(node);
    return function () { io.disconnect(); };
  }


  /* ======================================================
     1. OpenPaths：手机里的录屏（看到时才加载、播放）
     ====================================================== */
  function mountOpenPaths(card) {
    var video = card.querySelector('.op-video');
    if (!video) return null;
    var started = false;
    video.addEventListener('playing', function () { video.classList.add('is-ready'); });
    video.addEventListener('error', function () { video.remove(); }, true);

    var stop = watchVisible(card, function (visible) {
      if (visible && !reduceMotion.matches) {
        if (!started) {
          started = true;
          video.src = video.getAttribute('data-src');
        }
        var p = video.play();
        if (p && p.catch) p.catch(function () {});
      } else if (started) {
        video.pause();
      }
    });
    return function () { stop(); video.pause(); };
  }


  /* ======================================================
     2. Vice Versa：两列笔记卡片无限向上滚动；悬停时慢下来
     ====================================================== */
  function noteCard(n, k) {
    var card = el('div', 'vv-note');
    var pic = el('div', 'vv-img');
    pic.style.setProperty('--c', n.color);
    pic.style.setProperty('--ar', n.ratio);
    var i = el('img');
    i.alt = '';
    i.setAttribute('data-src', n.img);
    pic.appendChild(i);
    loadImg(i);
    var text = el('div', 'vv-text');
    text.appendChild(el('p', 'vv-title', n.title));
    var meta = el('p', 'vv-meta');
    var who = el('span', 'vv-who');
    var av = el('i', 'vv-av');
    av.style.background = AVATAR_COLORS[k % AVATAR_COLORS.length];
    who.appendChild(av);
    who.appendChild(document.createTextNode('vice versa'));
    meta.appendChild(who);
    meta.appendChild(el('span', 'vv-likes', '♡ ' + n.likes));
    text.appendChild(meta);
    card.appendChild(pic);
    card.appendChild(text);
    return card;
  }

  function mountViceVersa(card) {
    var cols = [].slice.call(card.querySelectorAll('.vv-col'));
    if (!cols.length) return null;

    // 两列分别放一半笔记（第二列换个顺序），每列复制一遍用来无缝循环
    var tracks = cols.map(function (col, c) {
      var track = col.querySelector('.vv-track');
      var list = VV_NOTES.filter(function (_, k) { return k % 2 === c; });
      if (c === 1) list = list.slice(1).concat(list.slice(0, 1));
      for (var copy = 0; copy < 2; copy++) {
        list.forEach(function (n, k) { track.appendChild(noteCard(n, k + c * 3)); });
      }
      return { el: track, y: c === 1 ? 40 : 0 };
    });

    var factor = 1, target = 1, raf = null, last = 0, visible = false;

    function frame(t) {
      raf = null;
      var dt = last ? Math.min(0.05, (t - last) / 1000) : 0;
      last = t;
      factor += (target - factor) * Math.min(1, dt * 4);
      var cqw = card.clientWidth / 100;
      tracks.forEach(function (tr, c) {
        var half = tr.el.scrollHeight / 2;
        if (!half) return;
        tr.y = (tr.y + VV_SPEED[c] * cqw * factor * dt) % half;
        tr.el.style.transform = 'translate3d(0,' + (-tr.y).toFixed(2) + 'px,0)';
      });
      if (visible) raf = requestAnimationFrame(frame);
    }
    function start() { if (!raf && !reduceMotion.matches) { last = 0; raf = requestAnimationFrame(frame); } }
    function stopAnim() { if (raf) cancelAnimationFrame(raf); raf = null; }

    function slow() { target = 0.3; }
    function normal() { target = 1; }
    card.addEventListener('pointerenter', slow);
    card.addEventListener('pointerleave', normal);

    var unwatch = watchVisible(card, function (v) {
      visible = v;
      if (v) start(); else stopAnim();
    });
    // 减少动态效果：静止，但仍然排好位置
    if (reduceMotion.matches) frame(0);

    return function () {
      unwatch();
      stopAnim();
      card.removeEventListener('pointerenter', slow);
      card.removeEventListener('pointerleave', normal);
    };
  }


  /* ======================================================
     3. TCSSA：只需要加载照片，其余都是 CSS 动画
     ====================================================== */
  function mountTcssa(card) {
    card.querySelectorAll('img[data-src]').forEach(loadImg);
    return null;
  }


  var MOUNTERS = { 'openpaths': mountOpenPaths, 'vice-versa': mountViceVersa, 'tcssa': mountTcssa };

  /* ---------- 挂载：把封面场景放进每个 [data-cover] 卡片 ---------- */
  function mount(root) {
    var cleanups = [];
    root.querySelectorAll('[data-cover]').forEach(function (card) {
      var name = card.getAttribute('data-cover');
      var tpl = document.getElementById('cover-' + name);
      if (!tpl) return;
      card.appendChild(tpl.content.cloneNode(true));
      var scene = card.querySelector('.wc-scene');
      if (MOUNTERS[name]) cleanups.push(MOUNTERS[name](card));
      if (window.PlayPage && window.PlayPage.attachTilt) cleanups.push(window.PlayPage.attachTilt(card, scene));
    });
    return function destroy() {
      cleanups.forEach(function (fn) { if (fn) fn(); });
    };
  }

  window.WorkPage = { mount: mount };
})();
