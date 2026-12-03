/* ==========================================================
   草稿开关：还没做完的部分，线上先藏起来
   - true  = 线上显示
   - false = 线上隐藏（本地 localhost 打开时照常显示，方便继续改）
   想打开某一块：把对应的 false 改成 true，再上线即可
   ========================================================== */
window.SITE_CONFIG = {
  friends:   false,   // play 页的朋友卡片
  viceVersa: false,   // work 里的 Vice Versa（列表只显示标题 + coming soon，详情页打不开）
  tcssa:     false    // work 里的 TCSSA（同上）
};


/* ---------- 下面不用改 ----------
   本地预览“线上效果”：打开 http://localhost:8417/?online （同一个浏览器标签里一直有效）
   回到本地模式：打开 http://localhost:8417/?online=0
   （要加在首页网址后面；/work 这类网址会先跳转，问号后面的内容会丢掉） */
(function () {
  var cfg = window.SITE_CONFIG;
  var ROUTE_KEYS = { 'work/vice-versa': 'viceVersa', 'work/tcssa': 'tcssa' };

  var h = location.hostname;
  var isLocal = h === 'localhost' || h === '127.0.0.1' || h === '[::1]' || h === '' || /\.localhost$/.test(h);

  var forceOnline = false;
  try {
    var q = new URLSearchParams(location.search);
    if (q.has('online')) {
      if (q.get('online') === '0') sessionStorage.removeItem('previewOnline');
      else sessionStorage.setItem('previewOnline', '1');
    }
    forceOnline = sessionStorage.getItem('previewOnline') === '1';
  } catch (e) {}

  var draftMode = !isLocal || forceOnline;   // true = 按开关隐藏

  window.SITE_DRAFT = {
    online: draftMode,
    show: function (key) { return !draftMode || cfg[key] === true; },
    routeVisible: function (route) {
      var key = ROUTE_KEYS[route];
      return !key || this.show(key);
    }
  };
})();
