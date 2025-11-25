# JS Quick Run – Development Roadmap

## 📋 Tổng quan

Tài liệu này mô tả chi tiết lộ trình phát triển extension JS Quick Run, từ khởi tạo dự án đến khi publish lên Marketplace.

---

## Phase 1 — Khởi tạo dự án

### Mục tiêu
Thiết lập môi trường phát triển và cấu trúc dự án cơ bản.

### Các bước thực hiện

1. **Khởi tạo extension với Yeoman**
   ```bash
   yo code
   ```
   - Chọn TypeScript template
   - Chọn bundler: esbuild
   - Chọn package manager: yarn

2. **Tạo cấu trúc thư mục**
   ```
   src/
   ├── extension.ts
   ├── runner/
   │   ├── nodeRunner.ts
   │   └── sandboxRunner.ts
   └── utils/
       └── detector.ts
   ```

3. **Cấu hình esbuild**
   - Kiểm tra file `esbuild.js` đã được tạo
   - Đảm bảo cấu hình phù hợp với TypeScript

4. **Cài đặt dependencies cần thiết**
   ```bash
   yarn add <dependencies>
   ```

### Deliverables
- ✅ Dự án được khởi tạo với TypeScript
- ✅ Cấu trúc thư mục đã được tạo
- ✅ Build system hoạt động

### Thời gian ước tính
1-2 giờ

---

## Phase 2 — Core execution engine

### Mục tiêu
Xây dựng các thành phần core để thực thi JavaScript và Node.js code.

### Các bước thực hiện

1. **Viết detector.ts**
   - Hàm phát hiện code có sử dụng Node.js APIs không
   - Kiểm tra các pattern: `require()`, `module.exports`, `process.*`, `__dirname`, `__filename`
   - Return: `'node'` hoặc `'sandbox'`

2. **Viết sandboxRunner.ts**
   - Sử dụng Node.js `vm` module
   - Tạo context an toàn để chạy JavaScript thuần
   - Xử lý stdout, stderr
   - Xử lý lỗi runtime

3. **Viết nodeRunner.ts**
   - Tạo temporary file từ code
   - Chạy file bằng `child_process.spawn` hoặc `exec`
   - Capture output và errors
   - Cleanup temporary file sau khi chạy

4. **Tích hợp detector với runners**
   - Tự động chọn runner dựa trên kết quả detector

### Deliverables
- ✅ `detector.ts` hoạt động chính xác
- ✅ `sandboxRunner.ts` có thể chạy JavaScript thuần
- ✅ `nodeRunner.ts` có thể chạy Node.js code
- ✅ Logic tự động chọn runner hoạt động

### Thời gian ước tính
4-6 giờ

---

## Phase 3 — VS Code integration

### Mục tiêu
Tích hợp extension với VS Code API, đăng ký commands và UI.

### Các bước thực hiện

1. **Tạo OutputChannel**
   - Tên: "JS Quick Run Output"
   - Clear screen mỗi lần chạy mới
   - Hiển thị output đẹp mắt

2. **Đăng ký command: runSelection**
   - Lấy selected text từ active editor
   - Gọi detector để xác định runner
   - Chạy code và hiển thị kết quả

3. **Đăng ký command: runFile**
   - Lấy toàn bộ nội dung file hiện tại
   - Gọi detector để xác định runner
   - Chạy code và hiển thị kết quả

4. **Tạo context menu**
   - Hiển thị khi có selection
   - Menu item: "JS Quick Run: Run Selection"

5. **Tạo keybinding**
   - `Ctrl + Alt + R` (Windows/Linux)
   - `Cmd + Alt + R` (macOS)
   - Gọi command `runFile`

6. **Cập nhật package.json**
   - Đăng ký commands trong `contributes.commands`
   - Đăng ký context menu trong `contributes.menus`
   - Đăng ký keybindings trong `contributes.keybindings`

### Deliverables
- ✅ OutputChannel hoạt động
- ✅ Command runSelection hoạt động
- ✅ Command runFile hoạt động
- ✅ Context menu xuất hiện đúng
- ✅ Keybinding hoạt động

### Thời gian ước tính
3-4 giờ

---

## Phase 4 — Testing

### Mục tiêu
Đảm bảo extension hoạt động ổn định với nhiều trường hợp khác nhau.

### Các test cases

1. **Test với JavaScript thuần**
   ```javascript
   console.log("Hello World");
   let x = 1 + 2;
   console.log(x);
   ```

2. **Test với Node.js script**
   ```javascript
   const fs = require('fs');
   console.log(__dirname);
   ```

3. **Test với lỗi runtime**
   ```javascript
   undefinedFunction();
   ```

4. **Test với lỗi syntax**
   ```javascript
   let x = {
   ```

5. **Test với selection**
   - Chọn một phần code và chạy
   - Kiểm tra output đúng

6. **Test với file**
   - Mở file .js và chạy toàn bộ
   - Kiểm tra output đúng

7. **Test cross-platform**
   - Test trên Windows
   - Test trên macOS
   - Test trên Linux

### Deliverables
- ✅ Tất cả test cases pass
- ✅ Không có lỗi runtime nghiêm trọng
- ✅ Extension hoạt động ổn định trên các platform

### Thời gian ước tính
2-3 giờ

---

## Phase 5 — Optimization

### Mục tiêu
Cải thiện trải nghiệm người dùng và hiệu năng.

### Các cải tiến

1. **Thêm cancel option**
   - Cho phép hủy quá trình chạy code đang thực thi
   - Hiển thị nút "Cancel" trong output panel

2. **Cải thiện trải nghiệm output**
   - Format log đẹp hơn
   - Thêm timestamp
   - Highlight errors
   - Syntax highlighting cho output (nếu có thể)

3. **Xử lý edge cases**
   - Code chạy quá lâu (timeout)
   - Code sử dụng quá nhiều memory
   - Code có infinite loop

4. **Performance optimization**
   - Cache detector results
   - Optimize file I/O
   - Reduce memory footprint

### Deliverables
- ✅ Cancel option hoạt động
- ✅ Output được format đẹp
- ✅ Edge cases được xử lý
- ✅ Performance được cải thiện

### Thời gian ước tính
3-4 giờ

---

## Phase 6 — Packaging & Publishing

### Mục tiêu
Đóng gói extension và publish lên VS Code Marketplace.

### Các bước thực hiện

1. **Build extension**
   ```bash
   yarn build
   ```
   - Đảm bảo build thành công
   - Kiểm tra không có lỗi

2. **Tạo file .vsix**
   ```bash
   vsce package
   ```
   - Kiểm tra file .vsix được tạo
   - Test install extension từ file .vsix

3. **Chuẩn bị README.md**
   - Mô tả extension
   - Screenshots/GIFs
   - Hướng dẫn sử dụng
   - Features list

4. **Chuẩn bị CHANGELOG.md**
   - Ghi lại các thay đổi
   - Version history

5. **Chuẩn bị icon và assets**
   - Icon 128x128
   - Banner (nếu có)

6. **Publish lên Marketplace**
   ```bash
   vsce publish
   ```
   - Hoặc upload thủ công qua web

### Deliverables
- ✅ Extension được build thành công
- ✅ File .vsix được tạo
- ✅ README.md hoàn chỉnh
- ✅ Extension được publish lên Marketplace

### Thời gian ước tính
2-3 giờ

---

## 📊 Tổng kết

### Tổng thời gian ước tính
15-22 giờ

### Thứ tự ưu tiên
1. Phase 1 (Khởi tạo) - **Bắt buộc**
2. Phase 2 (Core engine) - **Bắt buộc**
3. Phase 3 (Integration) - **Bắt buộc**
4. Phase 4 (Testing) - **Quan trọng**
5. Phase 5 (Optimization) - **Tùy chọn**
6. Phase 6 (Publishing) - **Khi sẵn sàng release**

### Lưu ý
- Có thể phát triển song song một số task trong cùng phase
- Phase 5 có thể được thực hiện sau khi publish version đầu tiên
- Nên có version 0.1.0 để test trước khi publish chính thức

