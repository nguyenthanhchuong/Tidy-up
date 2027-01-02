# Tidy Up!

Game dọn nhà để học 1.200 từ tiếng Anh thông dụng (đời sống, công sở, làm việc với khách hàng). Trang tĩnh, chạy offline, tiến độ lưu trên máy người chơi.

- Thêm hoặc sửa từ: `words-*.js`, mỗi dòng `từ|loại|phiên âm|nghĩa|câu ví dụ|dịch câu`. Từ phải có nguyên dạng trong câu ví dụ.
- Từ cơ bản chỉ để tra khi chạm vào câu: `words-extra.js`, mỗi dòng `từ|phiên âm|nghĩa` hoặc `từ|=từ gốc`. Thêm câu ví dụ có chữ mới mà quên ghi ở đây thì `test.html` báo.
- Món đồ, vùng đặt đồ, cấp độ (`CAP_DO`): `scenes.js`, `scenes-more.js`, `scenes-new.js`. Thêm món mới thì ghi vào cuối `DO` để thứ tự ảnh ghép không lệch.
- Bài trí phòng theo góc nhìn chéo: `iso-phong.js`, dùng bộ dựng khối `iso.js`. Hình và vùng chạm sinh ra từ cùng một chỗ nên luôn khớp nhau.
- Game hiện ảnh trong `img/`. Sửa hình xong phải chạy `serve.ps1`, mở `bake.html`, gõ `await xuat()` trong console, rồi tăng `HINH` ở `app.js` và `sw.js`.
- Nhạc nền và tiếng hiệu ứng tự tạo bằng Web Audio: `nhac.js`.
- Luật chơi và lịch ôn: `logic.js`.
- Sửa xong: mở `test.html`, rồi tăng `?v=` trong `index.html` và `sw.js`, tăng `CACHE_VERSION`, và `APP_VERSION` trong `app.js`.
- Đồ lặt vặt rải quanh phòng (chỉ trang trí): `rac.js`. Thêm hình thì ghi vào cuối `HINH` rồi xuất ảnh lại.
