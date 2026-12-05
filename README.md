# Lớp MIX THPT · Tóm tắt, chữa bài & bài tập về nhà

Web ôn bài cho lớp **MIX THPT offline** (High School Fighter, 66B Hoàng Diệu, T7–CN 14h30–16h) của thầy Minto.

🏠 Trang chủ: https://mangomint1805.github.io/summary-thpt/
👩‍🏫 Xem mọi bài (kể cả bài chưa tới ngày): https://mangomint1805.github.io/summary-thpt/?gv (mở 1 lần trên máy thầy; sau đó góc dưới trái có nút “Xem như học sinh” để thấy đúng như học viên, bấm lại để về chế độ thầy)

## Mỗi buổi có

| Mục | Nội dung |
|---|---|
| 📘 Tóm tắt bài học | Dạng bài, kiến thức kiểm tra, kỹ thuật, mẹo nhớ nhanh |
| 📝 Chữa bài trong sách | Đáp án + lời giải: Lesson preparation, Check up, Practice (lấy từ file Key của trung tâm; phần Homework để làm online, không đưa lời giải ra đây) |
| ✍️ Bài tập về nhà | `bai-tap.html`: phần "Let's do homework" trong sách làm online, nộp xong chấm điểm và hiện lời giải từng câu (dữ liệu trong `docs/bai-tap-data.js`) |

| Buổi | Ngày | Bài |
|---|---|---|
| 1 | T7 05/12/2026 | Cloze Test · kỹ thuật C – E – P |
| 2 | CN 06/12/2026 | Text Completion · 3-Layer Elimination |

## Thêm buổi mới

Sửa `docs/lich.js` (`MIX_LESSONS`) thêm một dòng cho buổi mới, rồi thêm bài tập vào `docs/bai-tap-data.js`. Bài mở từ 0h ngày học. Giao diện dùng chung `style.css` với summary-new.

## Đăng nhập & kết quả bài tập

- Mọi trang bắt **đăng nhập Google** trước khi xem (`docs/gate.js`, dùng `assets/acc.js` — Firebase minto-english, giống summary-new).
- Học sinh phải điền **họ tên** khi nộp bài tập về nhà. Kết quả lưu vào `mt.mixhw.log` trên máy và tự đồng bộ lên tài khoản (Firestore `users/{uid}`).
- 👩‍🏫 Thầy xem kết quả: https://mangomint1805.github.io/summary-thpt/gv.html (đăng nhập bằng tài khoản giáo viên).
