# Website luyện phỏng vấn thực tập Đan Mạch

Biên soạn: **Dương Thị Lan Anh** – giáo viên ôn phỏng vấn Đại sứ quán Đan Mạch (khóa 4 buổi).

- `index.html` – trang học viên: 163 câu hỏi theo 8 chủ đề, câu trả lời mẫu tự điền theo hồ sơ, nghe đọc câu hỏi, ghi âm, phỏng vấn thử, 151 từ vựng, 8 điểm ngữ pháp, tiến độ.
- `teacher.html` – trang giáo viên: mở bài thi (đề 1–7) và mã PIN, phiếu chấm, kết quả.
- `config.js` – **chỗ duy nhất cô cần sửa** (mã giáo viên, chuỗi tạo PIN, link Google Sheet).
- `apps-script.gs` – đoạn mã để nhận bài nộp vào Google Sheet (không bắt buộc).

## 1. Đưa lên GitHub Pages (khoảng 10 phút)

1. Đăng nhập https://github.com → bấm **New repository** → đặt tên, ví dụ `pv-dan-mach` → chọn **Public** → **Create repository**.
2. Bấm **uploading an existing file** → kéo thả **tất cả file trong thư mục này** (không kéo thư mục cha) → **Commit changes**.
3. Vào **Settings → Pages** → mục *Branch* chọn `main` và `/ (root)` → **Save**.
4. Chờ 1–2 phút, link sẽ là: `https://<tên-tài-khoản>.github.io/pv-dan-mach/`
   - Link học viên: `.../pv-dan-mach/`
   - Link giáo viên: `.../pv-dan-mach/teacher.html`

Ghi âm chỉ chạy khi trang mở bằng `https://` (GitHub Pages có sẵn). Học viên dùng Chrome (Android, máy tính) hoặc Safari (iPhone).

## 2. Đổi mã giáo viên và chuỗi tạo PIN

Mở `config.js` trên GitHub → biểu tượng bút chì → sửa `TEACHER_CODE` và `PIN_SECRET` → **Commit changes**.
Đổi `PIN_SECRET` cũng là cách **đóng mọi bài thi ngay lập tức**.

## 3. Nhận bài nộp vào Google Sheet (không bắt buộc)

1. Tạo một Google Sheet mới, đặt tên ví dụ "Kết quả PV Đan Mạch".
2. **Tiện ích mở rộng → Apps Script** → xóa mã có sẵn → dán toàn bộ `apps-script.gs` → Lưu.
3. **Triển khai → Tùy chọn triển khai mới** → loại **Ứng dụng web** → *Thực thi với tư cách*: **Tôi**; *Người có quyền truy cập*: **Bất kỳ ai** → **Triển khai** → cấp quyền.
4. Sao chép **URL ứng dụng web** (đuôi `/exec`) → dán vào `SHEET_URL` trong `config.js`.
5. Dán link mở Google Sheet vào `SHEET_VIEW` để hiện nút trên trang giáo viên.

Mỗi bài nộp tạo 1 dòng: họ tên, nhóm, đề, thời lượng, số lần rời trang, link file ghi âm (lưu trong thư mục Drive "Bai nop PV Dan Mach"), mốc thời gian từng câu.

Nếu để trống `SHEET_URL`, học viên bấm **Tải file ghi âm** và gửi qua Zalo.

## Lưu ý bảo mật

Mã giáo viên và mã PIN nằm trong mã nguồn trang, nên chỉ đủ để ngăn học viên tự mở đề, không phải bảo mật tuyệt đối. Không đưa thông tin cá nhân của học viên vào các file này. Hồ sơ học viên điền chỉ lưu trên trình duyệt của chính máy học viên.
