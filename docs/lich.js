/* Lịch lớp MIX THPT – sửa ở đây khi có buổi mới.
   ngay: ngày học (YYYY-MM-DD). Bài tóm tắt và chữa bài mở từ 0h ngày học.
   hw: mã bài tập về nhà trong bai-tap-data.js (làm online, chấm điểm và xem lời giải liền).
   Mở link có ?gv một lần trên máy thầy để xem mọi bài (khóa đơn giản trên trình duyệt).
   Máy thầy có nút nổi góc dưới trái để chuyển sang "xem như học sinh" (thấy bài khóa đúng như học viên) và quay lại. */
var MIX_LESSONS = [
  { buoi: 1, ngay: '2026-12-05', gio: '', ten: 'Cloze Test', mo_ta: 'Đọc tờ rơi, quảng cáo, thông báo · điền 6 chỗ trống · kỹ thuật C – E – P',
    tom: 'bai/buoi-1-cloze-test.html', chua: 'bai/buoi-1-chua-bai.html', hw: 'b1' },
  { buoi: 2, ngay: '2026-12-06', gio: '14h30', ten: 'Text Completion', mo_ta: 'Điền cụm từ, mệnh đề, câu vào đoạn văn · kỹ thuật 3 lớp lọc',
    tom: 'bai/buoi-2-text-completion.html', chua: 'bai/buoi-2-chua-bai.html', hw: 'b2' }
];
var MIX = (function () {
  var gv = false;
  try {
    if (/[?&]gv(=|&|$)/.test(location.search)) localStorage.setItem('mix.gv', '1');
    if (/[?&]hs(=|&|$)/.test(location.search) && localStorage.getItem('mix.gv')) localStorage.setItem('mix.gv', 'hs');
    var mode = localStorage.getItem('mix.gv');
    gv = mode === '1';
    // máy thầy: nút nổi để đổi qua lại "chế độ thầy" / "xem như học sinh"
    if (mode === '1' || mode === 'hs') document.addEventListener('DOMContentLoaded', function () {
      var b = document.createElement('button'); b.type = 'button'; b.className = 'gv-pill' + (gv ? '' : ' hs');
      b.innerHTML = gv ? '👩‍🏫 Chế độ thầy · <u>Xem như học sinh</u>' : '👀 Đang xem như học sinh · <u>Về chế độ thầy</u>';
      b.onclick = function () { try { localStorage.setItem('mix.gv', gv ? 'hs' : '1'); } catch (e) {} location.replace(location.pathname + location.search.replace(/([?&])(gv|hs)(=[^&]*)?(&|$)/g, '$1').replace(/[?&]$/, '') + location.hash); };
      document.body.appendChild(b);
    });
  } catch (e) {}
  function openAt(l) { var p = l.ngay.split('-'); return new Date(+p[0], p[1] - 1, +p[2], 0, 0, 0); }
  function isOpen(l) { return gv || new Date() >= openAt(l); }
  function fmt(l) { var p = l.ngay.split('-'), d = openAt(l), t = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][d.getDay()]; return t + ', ' + p[2] + '/' + p[1]; }
  function byBuoi(n) { for (var i = 0; i < MIX_LESSONS.length; i++) if (MIX_LESSONS[i].buoi === n) return MIX_LESSONS[i]; return null; }
  // chặn mở thẳng link bài chưa tới ngày
  function guard(n, home) {
    var l = byBuoi(n); if (!l || isOpen(l)) return;
    document.documentElement.style.visibility = 'hidden';
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelector('main').innerHTML = '<h1>🔒 Bài chưa mở</h1><p class="sub">Bài Buổi ' + l.buoi + ' sẽ mở vào ' + fmt(l) + '.</p><p><a class="btn" href="' + home + '">← Về trang chủ</a></p>';
      document.documentElement.style.visibility = '';
    });
  }
  return { gv: gv, isOpen: isOpen, fmt: fmt, byBuoi: byBuoi, guard: guard };
})();
