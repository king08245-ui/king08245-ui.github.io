// biz.js 의 값을 화면에 넣는다 (바깥 요청 없음, 쿠키·저장 없음)
(function () {
  var S = window.SITE || {};
  var lang = document.documentElement.lang || 'ko';
  // 값은 글자 하나 또는 언어별 { ko, en, ja } — 그 언어 값이 없으면 ko → en
  function pick(v) { return v && typeof v === 'object' ? (v[lang] != null ? v[lang] : v.ko != null ? v.ko : v.en) : v; }
  function trim(v) { v = pick(v); return typeof v === 'string' ? v.trim() : ''; }

  // 사업자 정보: 값이 있는 줄만 보이고, 하나도 없으면 묶음째 숨김
  var biz = S.biz || {};
  document.querySelectorAll('[data-biz-list]').forEach(function (list) {
    var any = false;
    list.querySelectorAll('[data-biz]').forEach(function (row) {
      var v = trim(biz[row.getAttribute('data-biz')]);
      row.hidden = !v;
      if (v) { row.querySelector('dd').textContent = v; any = true; }
    });
    list.hidden = !any;
  });

  // 구글 플레이 단추: 출시 전에는 '곧 출시'(누를 수 없음)
  if (S.playLive && trim(S.playUrl)) {
    document.querySelectorAll('[data-play]').forEach(function (el) {
      var a = document.createElement('a');
      a.className = 'btn play';
      a.href = S.playUrl;
      a.rel = 'noopener';
      a.textContent = el.getAttribute('data-live');
      el.replaceWith(a);
    });
  }

  // 시행일
  var eff = trim(S.effective);
  var m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(eff);
  document.querySelectorAll('[data-effective]').forEach(function (p) {
    if (!m) { p.hidden = true; return; }
    var t = p.querySelector('time');
    t.dateTime = eff;
    var d = new Date(Date.UTC(+m[1], +m[2] - 1, +m[3]));
    try { t.textContent = new Intl.DateTimeFormat(lang, { year: 'numeric', month: 'long', day: 'numeric', timeZone: 'UTC' }).format(d); }
    catch (e) { t.textContent = eff; }
    p.hidden = false;
  });
})();
