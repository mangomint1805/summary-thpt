/* Lịch lớp MIX THPT – sửa ở đây khi có buổi mới.
   ngay: ngày học (YYYY-MM-DD). Bài tóm tắt và chữa bài mở từ 0h ngày học.
   hw: mã bài tập về nhà trong bai-tap-data.js (làm online, chấm điểm và xem lời giải liền).
   tom / chua / hw bỏ trống = chưa soạn (trang chủ hiện "đang cập nhật"). form: Google Form của trung tâm. test: [tên, link] bài kiểm tra.
   Mở link có ?gv một lần trên máy thầy để xem mọi bài (khóa đơn giản trên trình duyệt).
   Máy thầy có nút nổi góc dưới trái để chuyển sang "xem như học sinh" (thấy bài khóa đúng như học viên) và quay lại. */
var MIX_LESSONS = [
  { buoi: 1, ngay: '2026-12-05', gio: '14h30', ten: 'Cloze Test', mo_ta: 'Đọc tờ rơi, quảng cáo, thông báo · điền 6 chỗ trống · kỹ thuật C – E – P',
    tom: 'bai/buoi-1-cloze-test.html', chua: 'bai/buoi-1-chua-bai.html', hw: 'b1', form: 'https://forms.gle/8wSxbPSTWX1Qe1xC7' },
  { buoi: 2, ngay: '2026-12-06', gio: '14h30', ten: 'Text Completion', mo_ta: 'Điền cụm từ, mệnh đề, câu vào đoạn văn · kỹ thuật 3 lớp lọc',
    tom: 'bai/buoi-2-text-completion.html', chua: 'bai/buoi-2-chua-bai.html', hw: 'b2', form: 'https://forms.gle/ZMj98MkKfDJFonPw5',
    test: ['Diagnostic Test', 'https://forms.gle/8yGqc9XNFbgh7kiC7'] },
  { buoi: 3, ngay: '2026-12-12', gio: '14h30', ten: 'Reading for Specific Details', mo_ta: 'Đọc hiểu tìm chi tiết · kỹ thuật S&M (Scan & Match) · chủ đề Gia đình & Thế hệ',
    tom: 'bai/buoi-3-scan-match.html', chua: 'bai/buoi-3-chua-bai.html', hw: 'b3', form: 'https://forms.gle/NyowCv6jnJaEg5HY8' },
  { buoi: 4, ngay: '2026-12-13', gio: '14h30', ten: 'Reading for Main Ideas', mo_ta: 'Đọc hiểu tìm ý chính · kỹ thuật The “TOO” rule · chủ đề Sức khỏe', form: 'https://forms.gle/mfiRgWFVfCA3zRRd8' },
  { buoi: 5, ngay: '2026-12-19', gio: '14h30', ten: 'Vocabulary in Context', mo_ta: 'Tìm nghĩa của từ trong ngữ cảnh · kỹ thuật The Puzzle · chủ đề Tự lập & Học tập chủ động', form: 'https://forms.gle/E6gPNcixXy7prf9h7' },
  { buoi: 6, ngay: '2026-12-20', gio: '14h30', ten: 'Reference Questions', mo_ta: 'Đọc hiểu tìm tham chiếu · kỹ thuật Back-trace · chủ đề Bình đẳng giới', form: 'https://forms.gle/ap1NtyjMZ1KgdVii9', test: ['Exam Practice Test 1'] },
  { buoi: 7, ngay: '2026-12-26', gio: '14h30', ten: 'Paraphrase Questions', mo_ta: 'Tìm câu diễn đạt lại đúng nhất · kỹ thuật Breakdown – Match · chủ đề Di sản & Văn hóa', form: 'https://forms.gle/Z1TYMhbHZDZCNHP4A' },
  { buoi: 8, ngay: '2026-12-27', gio: '14h30', ten: 'Sentence Insertion', mo_ta: 'Chèn câu vào đoạn văn · kỹ thuật Cohesion Link · chủ đề Môi trường', form: 'https://forms.gle/78rUp5SmRhYCoioM6', test: ['Exam Practice Test 2'] },
  { buoi: 9, ngay: '2027-01-02', gio: '14h30', ten: 'Inference Questions', mo_ta: 'Câu hỏi suy luận · kỹ thuật Logic Deduction · chủ đề Phát triển bền vững', form: 'https://forms.gle/QJcCPy5g2AMDZ3sb8' },
  { buoi: 10, ngay: '2027-01-03', gio: '14h30', ten: 'Kiểm tra cuối khóa', mo_ta: 'Bài thi đánh giá năng lực theo format đề thi tốt nghiệp THPT', thi: true }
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
