# Hướng dẫn Test JS Quick Run Extension

## 🚀 Cách chạy extension trong Development Mode

### Bước 1: Mở Extension Development Host

1. Mở VS Code trong thư mục dự án `js-quick-run`
2. Nhấn `F5` hoặc vào menu: **Run > Start Debugging**
3. Một cửa sổ VS Code mới sẽ mở ra (Extension Development Host)
4. Extension sẽ được load trong cửa sổ này

### Bước 2: Test các tính năng

## ✅ Test Case 1: Run Selection với JavaScript thuần

1. Trong Extension Development Host, mở file `test-samples/pure-js.js`
2. Bôi đen đoạn code sau:
   ```javascript
   let x = 10;
   let y = 20;
   console.log(`Sum: ${x + y}`);
   ```
3. Chuột phải → Chọn **"JS Quick Run: Run Selection"**
4. **Kỳ vọng:**
   - Output panel "JS Quick Run Output" sẽ mở
   - Hiển thị: "Detected: JavaScript Sandbox"
   - Hiển thị: "Sum: 30"

## ✅ Test Case 2: Run File với JavaScript thuần

1. Mở file `test-samples/pure-js.js`
2. Nhấn `Ctrl + Alt + R` (Windows/Linux) hoặc `Cmd + Alt + R` (macOS)
3. **Kỳ vọng:**
   - Output panel hiển thị toàn bộ output của file
   - Detected: JavaScript Sandbox
   - Tất cả console.log được hiển thị

## ✅ Test Case 3: Run File với Node.js code

1. Mở file `test-samples/node-js.js`
2. Nhấn `Ctrl + Alt + R` (hoặc `Cmd + Alt + R`)
3. **Kỳ vọng:**
   - Detected: Node.js
   - Hiển thị __dirname, __filename, process.version
   - Chạy thành công với Node.js runtime

## ✅ Test Case 4: Auto Detection

1. Tạo file mới với nội dung:
   ```javascript
   console.log("Hello");
   ```
   - Chạy → Kỳ vọng: Detected: JavaScript Sandbox

2. Thêm vào file:
   ```javascript
   const fs = require('fs');
   console.log("Hello");
   ```
   - Chạy → Kỳ vọng: Detected: Node.js

## ✅ Test Case 5: Error Handling

1. Mở file `test-samples/test-errors.js`
2. Chọn đoạn code có `undefinedFunction()`
3. Chạy Run Selection
4. **Kỳ vọng:**
   - Error được hiển thị trong output panel
   - Error message rõ ràng

## ✅ Test Case 6: Context Menu

1. Mở file `.js` bất kỳ
2. Bôi đen một đoạn code
3. Chuột phải
4. **Kỳ vọng:**
   - Menu item "JS Quick Run: Run Selection" xuất hiện
   - Menu chỉ xuất hiện khi có selection và file là `.js`

## ✅ Test Case 7: Keybinding

1. Mở file `.js` bất kỳ
2. Nhấn `Ctrl + Alt + R` (hoặc `Cmd + Alt + R`)
3. **Kỳ vọng:**
   - File được chạy ngay lập tức
   - Output hiển thị trong panel

## ✅ Test Case 8: Empty Selection

1. Mở file `.js`
2. Không chọn gì cả
3. Chuột phải → "Run Selection"
4. **Kỳ vọng:**
   - Warning message: "Please select some code to run"

## ✅ Test Case 9: No Active File

1. Đóng tất cả file
2. Nhấn `Ctrl + Alt + R`
3. **Kỳ vọng:**
   - Warning message: "No active file to run"

## 📋 Checklist Test

- [ ] Run Selection với JavaScript thuần
- [ ] Run File với JavaScript thuần
- [ ] Run File với Node.js code
- [ ] Auto detection hoạt động đúng
- [ ] Error handling hiển thị đúng
- [ ] Context menu xuất hiện đúng
- [ ] Keybinding hoạt động
- [ ] Empty selection được xử lý
- [ ] No active file được xử lý
- [ ] Output panel clear mỗi lần chạy mới
- [ ] Timeout hoạt động (nếu code chạy quá lâu)

## 🐛 Debug Tips

Nếu có lỗi:

1. Kiểm tra Debug Console trong VS Code (nơi bạn chạy F5)
2. Xem Output panel "JS Quick Run Output"
3. Kiểm tra terminal để xem có lỗi build không
4. Đảm bảo extension đã được build: `yarn compile`

## 🔄 Rebuild Extension

Nếu bạn thay đổi code:

1. Dừng Extension Development Host
2. Chạy: `yarn compile`
3. Nhấn F5 lại để reload extension

Hoặc dùng watch mode:
```bash
yarn watch
```
Sau đó nhấn F5, extension sẽ tự động reload khi code thay đổi.

