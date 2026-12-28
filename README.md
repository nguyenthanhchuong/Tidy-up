# Tidy Up!

Game dọn nhà để học 1.000 từ tiếng Anh thông dụng (đời sống, công sở, làm việc với khách hàng). Trang tĩnh, chạy offline, tiến độ lưu trên máy người chơi.

- Thêm hoặc sửa từ: `words-*.js`, mỗi dòng `từ|loại|phiên âm|nghĩa|câu ví dụ|dịch câu`. Từ phải có nguyên dạng trong câu ví dụ.
- Từ cơ bản chỉ để tra khi chạm vào câu: `words-extra.js`, mỗi dòng `từ|phiên âm|nghĩa` hoặc `từ|=từ gốc`. Thêm câu ví dụ có chữ mới mà quên ghi ở đây thì `test.html` báo.
- Sửa phòng: `scenes.js`. Luật chơi và lịch ôn: `logic.js`.
- Sửa xong: mở `test.html`, rồi tăng `?v=` trong `index.html` và `sw.js`, tăng `CACHE_VERSION`, và `APP_VERSION` trong `app.js`.
