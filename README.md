# Lớp MIX THPT · Tóm tắt, chữa bài & bài tập về nhà

Web ôn bài cho lớp **MIX THPT offline** (High School Fighter, Phan Văn Trị, Gò Vấp, T7–CN 14h30–16h) của thầy Minto.

🏠 Trang chủ: https://mangomint1805.github.io/summary-thpt/
👩‍🏫 Xem mọi bài (kể cả bài chưa tới ngày): https://mangomint1805.github.io/summary-thpt/?gv (mở 1 lần trên máy thầy; sau đó góc dưới trái có nút “Xem như học sinh” để thấy đúng như học viên, bấm lại để về chế độ thầy)

## Mỗi buổi có

| Mục | Nội dung |
|---|---|
| 📘 Tóm tắt bài học | Dạng bài, kiến thức kiểm tra, kỹ thuật, mẹo nhớ nhanh |
| 📝 Chữa bài trong sách | Đáp án + lời giải: Lesson preparation, Check up, Practice (lấy từ file Key của trung tâm; phần Homework để làm online, không đưa lời giải ra đây) |
| ✍️ Bài tập về nhà | `bai-tap.html`: phần "Let's do homework" trong sách làm online, nộp xong chấm điểm và hiện lời giải từng câu (dữ liệu trong `docs/bai-tap-data.js`) |

| Buổi | Ngày | Bài | Trên web |
|---|---|---|---|
| 1 | T7 05/12/2026 | Cloze Test · C – E – P | ✅ đủ |
| 2 | CN 06/12/2026 | Text Completion · 3-Layer Elimination | ✅ đủ · Diagnostic Test |
| 3 | T7 12/12/2026 | Reading for Specific Details · S&M | ✅ đủ |
| 4 | CN 13/12/2026 | Reading for Main Ideas · The “TOO” rule | ✅ đủ |
| 5 | T7 19/12/2026 | Vocabulary in Context · The Puzzle | ✅ đủ |
| 6 | CN 20/12/2026 | Reference Questions · Back-trace | ✅ đủ · Exam Practice Test 1 (chưa có đề) |
| 7 | T7 26/12/2026 | Paraphrase · Breakdown – Match | ⏳ |
| 8 | CN 27/12/2026 | Sentence Insertion · Cohesion Link | ⏳ · Exam Practice Test 2 |
| 9 | T7 09/01/2027 (dự kiến) | Inference · Logic Deduction | ⏳ |
| 10 | CN 10/01/2027 (dự kiến) | Kiểm tra cuối khóa | — |

## Sổ tay kỹ thuật

`docs/so-tay.html`: mỗi dạng bài một thẻ (tên kỹ thuật + 3 bước). Thẻ của buổi chưa học tự ẩn, tới ngày học mới hiện. Thêm buổi mới thì chép một khối `<details class="sec tech" data-b="…">` trong trang (mỗi buổi một thẻ).

> Đáp án bài tập về nhà Buổi 4–6 và phần chuẩn bị Buổi 5–7 do Claude tự giải (chưa có file Key của trung tâm). Có Key thì đối chiếu lại `bai-tap-data.js`.

## Chống mất gốc

`docs/nen.html` + `docs/nen-data.js`: 14 bài ngữ pháp nền chép từ repo toeic (`data/nen.js`, nhóm Ngữ pháp), đã sửa phần "Vì sao cần học" cho đề THPT. Sửa nội dung bài ở toeic thì chép lại sang đây.

## Thêm buổi mới

Sửa `docs/lich.js` (`MIX_LESSONS`) thêm một dòng cho buổi mới, rồi thêm bài tập vào `docs/bai-tap-data.js`. Bài mở lúc 16h ngày học (sau khi tan lớp). Giao diện dùng chung `style.css` với summary-new.

## Đăng nhập & kết quả bài tập

- Mọi trang bắt **đăng nhập Google** trước khi xem (`docs/gate.js`, dùng `assets/acc.js` — Firebase minto-english, giống summary-new).
- Học sinh phải điền **họ tên** khi nộp bài tập về nhà. Kết quả lưu vào `mt.mixhw.log` trên máy và tự đồng bộ lên tài khoản (Firestore `users/{uid}`).
- 👩‍🏫 Thầy xem kết quả: https://mangomint1805.github.io/summary-thpt/gv.html (đăng nhập bằng tài khoản giáo viên).
