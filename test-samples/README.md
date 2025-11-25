# Test Samples

Các file test này dùng để kiểm tra các tính năng của JS Quick Run extension.

## Cách test

### 1. Test Run Selection
1. Mở file `test-selection.js` hoặc `pure-js.js`
2. Bôi đen (select) một đoạn code
3. Chuột phải → Chọn "JS Quick Run: Run Selection"
4. Xem kết quả trong Output panel (JS Quick Run Output)

### 2. Test Run File
1. Mở file `node-js.js` hoặc `pure-js.js`
2. Nhấn `Ctrl + Alt + R` (Windows/Linux) hoặc `Cmd + Alt + R` (macOS)
3. Hoặc dùng Command Palette: "JS Quick Run: Run File"
4. Xem kết quả trong Output panel

### 3. Test Error Handling
1. Mở file `test-errors.js`
2. Chạy toàn bộ file hoặc chọn đoạn code có lỗi
3. Kiểm tra xem error có được hiển thị đúng không

## Các file test

- **pure-js.js**: JavaScript thuần, sẽ chạy trong sandbox
- **node-js.js**: Node.js code, sẽ chạy bằng Node.js runtime
- **test-selection.js**: Các đoạn code nhỏ để test Run Selection
- **test-errors.js**: Test error handling

## Lưu ý

- Extension tự động phát hiện loại code (Node.js vs JavaScript thuần)
- Output sẽ hiển thị trong panel "JS Quick Run Output"
- Mỗi lần chạy mới sẽ clear output cũ

