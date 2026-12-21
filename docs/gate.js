/* ===== Bắt đăng nhập Google trước khi xem web =====
   Chưa đăng nhập thì che toàn bộ trang và hiện nút đăng nhập (dùng assets/acc.js, Firebase minto-english).
   Máy đã đăng nhập (mt.acc) thì cho xem ngay, nếu Firebase báo đã đăng xuất thì che lại.
   Chế độ giáo viên (?gv) không bị chặn. Đây chỉ là khoá trên trình duyệt, không phải bảo mật thật. */
(function () {
  'use strict';
  if (window.SN_GATE) return; window.SN_GATE = 1;
  var me = document.currentScript, src = (me && me.getAttribute('src')) || 'gate.js';
  var ACC = src.replace(/gate\.js.*$/, '') + 'assets/acc.js?v=10';
  var had = false; try { had = !!localStorage.getItem('mt.acc'); } catch (e) {}
  var root = document.documentElement, box = null, locked = false;
  var css = document.createElement('style');
  css.textContent = 'html.sn-auth body>*:not(.sn-auth-box){display:none!important}html.sn-auth body{background:var(--paper,#faf8f4)}' +
    '.sn-auth-box{max-width:420px;margin:12vh auto 24px;padding:26px 22px 22px;background:var(--card,#fff);border:1.5px solid var(--line,#ddd7c9);border-radius:16px;box-shadow:0 10px 30px rgba(30,35,43,.08);text-align:center;box-sizing:border-box;width:calc(100% - 32px);}' +
    '.sn-auth-box .ic{font-size:44px;line-height:1}' +
    '.sn-auth-box h2{font-family:Fraunces,Lora,"Times New Roman",serif;font-weight:600;font-size:24px;margin:12px 0 6px;color:var(--ink,#1e232b)}' +
    '.sn-auth-box p{color:var(--dim,#666e7a);margin:4px 0 0;font-size:15.5px;line-height:1.55}' +
    '.sn-auth-box .mp-acc{text-align:left;margin-top:16px;border-top:1px dashed var(--line,#e2dbcd);padding-top:14px;font-size:15px}' +
    '.sn-auth-box .mp-acc .ma-g{font-size:15.5px;padding:13px}' +
    '.sn-auth-box .mp-acc .ma-t{display:none}' +
    '.sn-auth-box .ia-t{display:block;font-size:16px;color:#c2410c;margin-bottom:4px}.sn-auth-box .ia-p{margin:0 0 6px!important;font-size:15px!important}' +
    '.sn-auth-box .ia-s{margin:0 0 12px;padding-left:20px;font-size:15px;line-height:1.6}' +
    '.sn-auth-box .ia-b{display:block;width:100%;box-sizing:border-box;text-align:center;margin-top:8px;font:600 15.5px/1 inherit;padding:13px;border-radius:12px;border:1.5px solid var(--amber,#a8691a);background:var(--card,#fff);color:var(--amber-ink,#6b4410);cursor:pointer;text-decoration:none}' +
    '.sn-auth-box a.ia-b{background:var(--amber,#a8691a);color:#fff}.sn-auth-box .ia-ok{display:block;margin-top:8px;color:var(--teal,#1f8a86);font-weight:600}' +
    '.sn-auth-box .ia-ok[hidden]{display:none}.sn-auth-box .ia-b{font-family:inherit}.sn-auth-box .ios-tip{display:block;margin-top:10px;color:var(--dim,#666e7a);font-size:13px}' +
    '.sn-auth-box .wait{color:var(--dim,#666e7a);font-size:14.5px}' +
    '.sn-auth-box .retry{margin-top:10px;font:600 14.5px/1 inherit;padding:10px 16px;border-radius:10px;border:1.5px solid var(--amber,#a8691a);background:var(--card,#fff);color:var(--amber-ink,#6b4410);cursor:pointer}';
  document.head.appendChild(css);

  function draw() {
    if (!locked || !document.body) return;
    if (!box) {
      box = document.createElement('div'); box.className = 'sn-auth-box';
      box.innerHTML = '<div class="ic">🔐</div><h2>Đăng nhập để học</h2>' +
        '<p>Web dành cho học viên lớp MIX THPT của thầy Minto. Đăng nhập Google một lần, lần sau vào là học được luôn. Bài tập về nhà sẽ gửi kết quả cho thầy theo tài khoản này.</p>' +
        '<div class="mp-acc"><span class="wait">Đang tải nút đăng nhập…</span></div>';
      document.body.appendChild(box);
    }
    var acc = box.querySelector('.mp-acc');
    if (INAPP) { inApp(acc); return; }
    if (window.MACC) window.MACC.render(acc);
    if (!acc.querySelector('.ios-tip') && /iPhone|iPad|iPod/.test(UA)) acc.insertAdjacentHTML('beforeend', '<small class="ios-tip">Bấm đăng nhập mà báo lỗi “missing initial state” thì em mở link này bằng <b>Safari</b> nhé.</small>');
  }
  // Đăng nhập Google không chạy trong trình duyệt gắn sẵn của Zalo, Messenger, Facebook…
  var UA = navigator.userAgent || '';
  var INAPP = /Zalo|FBAN|FBAV|FB_IAB|FBIOS|Messenger|Instagram|Line\/|TikTok|musical_ly|Snapchat|; wv\)/i.test(UA);
  function inApp(acc) {
    var ios = /iPhone|iPad|iPod/.test(UA), app = /Zalo/i.test(UA) ? 'Zalo' : /Messenger|FBAN|FBAV|FB_IAB|FBIOS/i.test(UA) ? 'Messenger / Facebook' : 'ứng dụng này';
    var url = location.href.split('#')[0];
    acc.innerHTML = '<b class="ia-t">⚠️ Em đang mở web trong ' + app + '</b>' +
      '<p class="ia-p">Google không cho đăng nhập ở đây. Em mở web bằng <b>' + (ios ? 'Safari' : 'Chrome') + '</b> nhé:</p>' +
      '<ol class="ia-s"><li>Bấm nút <b>⋯</b> (hoặc <b>⋮</b>) ở góc ' + (ios ? 'dưới hoặc trên' : 'trên') + ' bên phải.</li><li>Chọn <b>“Mở bằng trình duyệt”</b> / <b>“Mở trong ' + (ios ? 'Safari' : 'Chrome') + '”</b>.</li></ol>' +
      (ios ? '' : '<a class="ia-b" href="intent://' + url.replace(/^https?:\/\//, '') + '#Intent;scheme=https;package=com.android.chrome;end">Mở bằng Chrome</a>') +
      '<button type="button" class="ia-b ia-c">📋 Sao chép link</button><small class="ia-ok" hidden>Đã chép! Mở ' + (ios ? 'Safari' : 'Chrome') + ' rồi dán link vào ô địa chỉ.</small>';
    acc.querySelector('.ia-c').onclick = function () {
      var ok = function () { acc.querySelector('.ia-ok').hidden = false; };
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, function () { prompt('Chép link này:', url); });
      else prompt('Chép link này:', url);
    };
  }
  function lock() { locked = true; root.classList.add('sn-auth'); if (document.body) draw(); else document.addEventListener('DOMContentLoaded', draw); }
  function unlock() {
    var was = locked; locked = false; root.classList.remove('sn-auth'); if (box) { box.remove(); box = null; }
    if (was) window.dispatchEvent(new Event('resize')); // trang vừa hiện ra: đo lại thanh Nộp bài để không bị thanh dưới che
  }
  function fail() {
    if (!locked) return; draw();
    var acc = box && box.querySelector('.mp-acc'); if (!acc) return;
    acc.innerHTML = '<span class="wait">Không tải được dịch vụ đăng nhập. Kiểm tra mạng (Wi-Fi / 4G) rồi thử lại nhé.</span><br><button type="button" class="retry">Thử lại</button>';
    acc.querySelector('.retry').onclick = function () { location.reload(); };
  }
  function watch() {
    window.MACC.load().then(function (fb) {
      fb.A.onAuthStateChanged(fb.auth, function (u) { if (u) unlock(); else lock(); });
    }, fail);
    if (locked) draw();
  }
  if (!had) lock();
  if (window.MACC) watch();
  else {
    var sc = document.createElement('script'); sc.src = ACC;
    sc.onload = function () { if (window.MACC) watch(); else fail(); };
    sc.onerror = fail;
    document.head.appendChild(sc);
  }
})();

