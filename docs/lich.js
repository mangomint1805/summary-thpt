/* Lịch lớp MIX THPT – sửa ở đây khi có buổi mới.
   ngay: ngày học (YYYY-MM-DD). Bài tóm tắt, chữa bài, bài tập và từ vựng mở lúc 16h ngày học (sau khi tan lớp).
   hw: mã bài tập về nhà trong bai-tap-data.js (làm online, chấm điểm và xem lời giải liền).
   sach / vo: số trang trong giáo trình và vở ghi chép (in trên trang).
   tom / chua / hw bỏ trống = chưa soạn (trang chủ hiện "đang cập nhật"). test: [tên, mã bài trong bai-tap-data.js] bài kiểm tra (chưa có mã = chỉ hiện nhãn).
   Mở link có ?gv một lần trên máy thầy để xem mọi bài (khóa đơn giản trên trình duyệt).
   Máy thầy có nút nổi góc dưới trái để chuyển sang "xem như học sinh" (thấy bài khóa đúng như học viên) và quay lại. */
var MIX_LESSONS = [
  { buoi: 1, sach: [1, 8], vo: [2, 7], ngay: '2026-12-05', gio: '14h30', ten: 'Cloze Test', mo_ta: 'Đọc tờ rơi, quảng cáo, thông báo · điền 6 chỗ trống · kỹ thuật C – E – P',
    tom: 'bai/buoi-1-cloze-test.html', chua: 'bai/buoi-1-chua-bai.html', hw: 'b1' },
  { buoi: 2, sach: [9, 19], vo: [8, 13], ngay: '2026-12-06', gio: '14h30', ten: 'Text Completion', mo_ta: 'Điền cụm từ, mệnh đề, câu vào đoạn văn · kỹ thuật 3 lớp lọc',
    tom: 'bai/buoi-2-text-completion.html', chua: 'bai/buoi-2-chua-bai.html', hw: 'b2', test: ['Diagnostic Test', 'dg'] },
  { buoi: 3, sach: [20, 31], vo: [14, 23], ngay: '2026-12-12', gio: '14h30', ten: 'Reading for Specific Details', mo_ta: 'Đọc hiểu tìm chi tiết · kỹ thuật S&M (Scan & Match) · chủ đề Gia đình & Thế hệ',
    tom: 'bai/buoi-3-scan-match.html', chua: 'bai/buoi-3-chua-bai.html', hw: 'b3' },
  { buoi: 4, sach: [32, 44], vo: [24, 33], ngay: '2026-12-13', gio: '14h30', ten: 'Reading for Main Ideas', mo_ta: 'Đọc hiểu tìm ý chính · kỹ thuật The “TOO” rule · chủ đề Sức khỏe',
    tom: 'bai/buoi-4-too-rule.html', chua: 'bai/buoi-4-chua-bai.html', hw: 'b4' },
  { buoi: 5, sach: [45, 56], vo: [34, 42], ngay: '2026-12-19', gio: '14h30', ten: 'Vocabulary in Context', mo_ta: 'Tìm nghĩa của từ trong ngữ cảnh · kỹ thuật The Puzzle · chủ đề Tự lập & Học tập chủ động',
    tom: 'bai/buoi-5-puzzle.html', chua: 'bai/buoi-5-chua-bai.html', hw: 'b5' },
  { buoi: 6, sach: [57, 68], vo: [43, 51], ngay: '2026-12-20', gio: '14h30', ten: 'Reference Questions', mo_ta: 'Đọc hiểu tìm tham chiếu · kỹ thuật Back-trace · chủ đề Bình đẳng giới',
    tom: 'bai/buoi-6-back-trace.html', chua: 'bai/buoi-6-chua-bai.html', hw: 'b6', test: ['Exam Practice Test 1 + 2', 'thuc-chien.html?t=1'] },
  { buoi: 7, sach: [69, 84], vo: [52, 62], ngay: '2026-12-26', gio: '14h30', ten: 'Paraphrase Questions', mo_ta: 'Tìm câu diễn đạt lại đúng nhất · kỹ thuật Breakdown – Match · chủ đề Di sản & Văn hóa',
    tom: 'bai/buoi-7-breakdown-match.html', chua: 'bai/buoi-7-chua-bai.html', hw: 'b7' },
  { buoi: 8, sach: [85, 100], vo: [63, 73], ngay: '2026-12-27', gio: '14h30', ten: 'Sentence Insertion', mo_ta: 'Chèn câu vào đoạn văn · kỹ thuật Cohesion Link · chủ đề Môi trường',
    tom: 'bai/buoi-8-cohesion-link.html', chua: 'bai/buoi-8-chua-bai.html', hw: 'b8', test: ['Exam Practice Test 3', 'thuc-chien.html?t=3'] },
  { buoi: 9, sach: [101, 117], vo: [74, 83], ngay: '2027-01-09', gio: '14h30', ten: 'Inference Questions', mo_ta: 'Câu hỏi suy luận · kỹ thuật Logic Deduction · chủ đề Phát triển bền vững · nghỉ Tết Dương lịch 01–03/01, ngày học dự kiến',
    tom: 'bai/buoi-9-logic-deduction.html', chua: 'bai/buoi-9-chua-bai.html', hw: 'b9' },
  { buoi: 10, ngay: '2027-01-10', gio: '14h30', ten: 'Kiểm tra cuối khóa', mo_ta: 'Bài thi đánh giá năng lực theo format đề thi tốt nghiệp THPT · ngày thi dự kiến', thi: true }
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
  // bài mở lúc 16h (giờ Việt Nam) ngày học, sau khi tan lớp
  function openAt(l) { var p = l.ngay.split('-'); return new Date(Date.UTC(+p[0], p[1] - 1, +p[2], 9, 0, 0)); }
  function isOpen(l) { return gv || new Date() >= openAt(l); }
  function fmt(l) { var p = l.ngay.split('-'), d = new Date(+p[0], p[1] - 1, +p[2]), t = ['Chủ nhật', 'Thứ 2', 'Thứ 3', 'Thứ 4', 'Thứ 5', 'Thứ 6', 'Thứ 7'][d.getDay()]; return t + ', ' + p[2] + '/' + p[1]; }
  // dòng số trang sách / vở ghi
  function pages(l) { var a = []; if (l.sach) a.push('Sách trang <b>' + l.sach[0] + '–' + l.sach[1] + '</b>'); if (l.vo) a.push('Vở ghi trang <b>' + l.vo[0] + '–' + l.vo[1] + '</b>'); return a.length ? '📖 ' + a.join(' · ') : ''; }
  function byBuoi(n) { for (var i = 0; i < MIX_LESSONS.length; i++) if (MIX_LESSONS[i].buoi === n) return MIX_LESSONS[i]; return null; }
  // chặn mở thẳng link bài chưa tới ngày
  function guard(n, home) {
    var l = byBuoi(n); if (!l) return;
    if (isOpen(l)) { var pg = pages(l); if (pg) document.addEventListener('DOMContentLoaded', function () { var h = document.querySelector('main h1'); if (!h) return; var e = document.createElement('p'); e.className = 'sub pg'; e.innerHTML = pg; var nx = h.nextElementSibling; (nx && nx.classList.contains('sub') ? nx : h).insertAdjacentElement('afterend', e); }); return; }
    document.documentElement.style.visibility = 'hidden';
    document.addEventListener('DOMContentLoaded', function () {
      document.querySelector('main').innerHTML = '<h1>🔒 Bài chưa mở</h1><p class="sub">Bài Buổi ' + l.buoi + ' sẽ mở lúc 16h00, ' + fmt(l) + ' (sau giờ học).</p><p><a class="btn" href="' + home + '">← Về trang chủ</a></p>';
      document.documentElement.style.visibility = '';
    });
  }
  return { gv: gv, isOpen: isOpen, fmt: fmt, pages: pages, byBuoi: byBuoi, guard: guard };
})();
