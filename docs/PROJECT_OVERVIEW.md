# JS Quick Run – Project Overview

## 🎯 Mục tiêu dự án

Tạo một Visual Studio Code extension giúp developer chạy nhanh JavaScript và Node.js trực tiếp trong editor mà không cần chuyển sang terminal, phù hợp cho:

- **Test nhanh các đoạn code**
- **Prototyping**
- **Debug logic nhỏ**
- **Học JavaScript/Node.js**

## ⚙️ Công nghệ & Tooling

- **TypeScript** - Ngôn ngữ phát triển chính
- **VS Code Extension API** - API chính thức của VS Code
- **Bundler: esbuild** - Nhanh, nhẹ, phù hợp cho dự án extension TypeScript
- **Package manager: yarn** - Ổn định, hiện đại và nhanh hơn npm
- **Node.js runtime** - Để chạy code Node.js
- **VM sandbox** - Để chạy JavaScript thuần

## ✨ Tính năng chính

### 🔹 3.1 Run Selection

- Người dùng bôi đen đoạn code
- Chuột phải → "JS Quick Run: Run Selection"
- Extension lấy đoạn code và thực thi
- Hiển thị kết quả trong Output panel

### 🔹 3.2 Run Entire File

- **Shortcut:** `Ctrl + Alt + R` (có thể tùy chỉnh)
- Chạy toàn bộ file `.js`
- Output hiển thị trong panel

### 🔹 3.3 Tự động chọn môi trường chạy

Extension sẽ tự động phát hiện:

- **Nếu code chứa:**
  - `require()`
  - `module.exports`
  - `process.*`
  - `__dirname`
  - `__filename`
  
  → **Chạy bằng Node.js runtime**

- **Nếu code thuần JavaScript:**
  
  → **Chạy bằng JS sandbox (vm module)**

### 🔹 3.4 Output panel riêng

- **Tên:** JS Quick Run Output
- Clear screen mỗi lần chạy
- In `stdout`, `stderr`
- In thông báo lỗi runtime nếu có

## 🏗️ Kiến trúc extension

### Cấu trúc thư mục

```
src/
│
├── extension.ts          // Entry point
├── runner/
│     ├── nodeRunner.ts   // Execute via Node.js
│     └── sandboxRunner.ts// Execute via VM
└── utils/
      └── detector.ts     // Detect script type
```

### Thành phần logic chính

1. **extension.ts** - Entry point, đăng ký commands và handlers
2. **nodeRunner.ts** - Xử lý chạy code Node.js
3. **sandboxRunner.ts** - Xử lý chạy JavaScript thuần trong sandbox
4. **detector.ts** - Logic phát hiện loại script (Node.js vs JavaScript thuần)

## 📦 Package.json Contributions

Extension sẽ đăng ký:

### ✔ Commands

- `jsQuickRun.runSelection` - Chạy đoạn code được chọn
- `jsQuickRun.runFile` - Chạy toàn bộ file

### ✔ Context Menu

- Xuất hiện khi editor có selection
- Menu item: "JS Quick Run: Run Selection"

### ✔ Keybindings

- **Run file:** `Ctrl + Alt + R` (Windows/Linux)
- **Run file:** `Cmd + Alt + R` (macOS)

## 🚀 Giai đoạn phát triển

Xem chi tiết trong [DEVELOPMENT_ROADMAP.md](./DEVELOPMENT_ROADMAP.md)

### Tóm tắt các phase:

1. **Phase 1** - Khởi tạo dự án
2. **Phase 2** - Core execution engine
3. **Phase 3** - VS Code integration
4. **Phase 4** - Testing
5. **Phase 5** - Optimization
6. **Phase 6** - Packaging & Publishing

## 🎉 Mở rộng tương lai

- Hỗ trợ chạy TypeScript (ts-node)
- Terminal riêng thay vì output panel
- Nút "Run" trên thanh tab editor
- Webview playground (giống JSFiddle)
- Giao diện setting để chọn runtime

