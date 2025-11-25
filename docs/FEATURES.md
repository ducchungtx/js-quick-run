# JS Quick Run – Features Documentation

## 📋 Tổng quan tính năng

JS Quick Run cung cấp các tính năng giúp developer chạy JavaScript và Node.js code nhanh chóng trực tiếp trong VS Code editor.

---

## ✨ Tính năng chính

### 1. Run Selection 🔹

**Mô tả:** Chạy đoạn code được chọn trong editor.

**Cách sử dụng:**
1. Bôi đen (select) đoạn code JavaScript/Node.js trong editor
2. Chuột phải → Chọn "JS Quick Run: Run Selection"
3. Kết quả sẽ hiển thị trong Output panel

**Ví dụ:**
```javascript
// Select đoạn code này:
let x = 10;
let y = 20;
console.log(x + y);
// Output: 30
```

**Use cases:**
- Test logic nhỏ
- Debug một phần code
- Học và thử nghiệm JavaScript

---

### 2. Run Entire File 🔹

**Mô tả:** Chạy toàn bộ file JavaScript/Node.js hiện tại.

**Cách sử dụng:**
1. Mở file `.js` trong editor
2. Nhấn `Ctrl + Alt + R` (Windows/Linux) hoặc `Cmd + Alt + R` (macOS)
3. Hoặc sử dụng Command Palette: "JS Quick Run: Run File"
4. Kết quả sẽ hiển thị trong Output panel

**Ví dụ:**
```javascript
// File: test.js
const fs = require('fs');
console.log('Current directory:', __dirname);
console.log('Node.js version:', process.version);
```

**Use cases:**
- Test toàn bộ script
- Chạy quick scripts
- Prototyping

---

### 3. Tự động phát hiện môi trường chạy 🔹

**Mô tả:** Extension tự động phát hiện loại code và chọn runtime phù hợp.

**Logic phát hiện:**

#### Node.js Runtime
Extension sẽ chạy bằng Node.js nếu code chứa:
- `require(...)` - Import modules
- `module.exports` - Export modules
- `exports.` - Export shorthand
- `process.*` - Process APIs (process.argv, process.env, etc.)
- `__dirname` - Current directory path
- `__filename` - Current file path

**Ví dụ Node.js code:**
```javascript
const fs = require('fs');
const path = require('path');
console.log(__dirname);
```

#### JavaScript Sandbox
Extension sẽ chạy trong sandbox nếu code là JavaScript thuần (không có Node.js APIs).

**Ví dụ JavaScript thuần:**
```javascript
let arr = [1, 2, 3, 4, 5];
let doubled = arr.map(x => x * 2);
console.log(doubled);
// Output: [2, 4, 6, 8, 10]
```

**Lợi ích:**
- Không cần cấu hình thủ công
- Tự động chọn runtime phù hợp
- Tối ưu performance

---

### 4. Output Panel riêng 🔹

**Mô tả:** Hiển thị kết quả trong Output panel chuyên dụng.

**Tính năng:**
- **Tên panel:** "JS Quick Run Output"
- **Auto clear:** Tự động xóa output cũ mỗi lần chạy mới
- **Stdout/Stderr:** Hiển thị cả standard output và error output
- **Error handling:** Hiển thị lỗi runtime và syntax errors rõ ràng

**Ví dụ output:**
```
=== JS Quick Run Output ===
Hello World
30
[2, 4, 6, 8, 10]
```

**Ví dụ error output:**
```
=== JS Quick Run Output ===
Error: undefinedFunction is not defined
    at Object.<anonymous> (vm:1:1)
```

---

## 🎯 Use Cases

### 1. Quick Testing
```javascript
// Test nhanh một function
function add(a, b) {
  return a + b;
}
console.log(add(5, 3)); // Select và chạy
```

### 2. Prototyping
```javascript
// Thử nghiệm ý tưởng mới
let data = [1, 2, 3, 4, 5];
let result = data.filter(x => x > 2).map(x => x * 2);
console.log(result);
```

### 3. Debug Logic
```javascript
// Debug một phần logic
let x = 10;
let y = 20;
console.log('x:', x);
console.log('y:', y);
console.log('sum:', x + y);
```

### 4. Learning JavaScript
```javascript
// Học và thử nghiệm
let obj = { name: 'John', age: 30 };
console.log(Object.keys(obj));
console.log(Object.values(obj));
```

---

## ⌨️ Keyboard Shortcuts

| Action | Windows/Linux | macOS |
|--------|---------------|-------|
| Run File | `Ctrl + Alt + R` | `Cmd + Alt + R` |

**Lưu ý:** Shortcuts có thể được tùy chỉnh trong VS Code keybindings settings.

---

## 🖱️ Context Menu

Khi có selection trong editor, menu chuột phải sẽ hiển thị:
- **"JS Quick Run: Run Selection"** - Chạy đoạn code được chọn

---

## 🔮 Tính năng tương lai

### Đang lên kế hoạch:

1. **TypeScript Support**
   - Chạy TypeScript code với ts-node
   - Auto-compile TypeScript

2. **Dedicated Terminal**
   - Option để chạy trong terminal riêng thay vì output panel
   - Interactive mode

3. **Run Button**
   - Nút "Run" trên editor tab
   - Quick access không cần shortcut

4. **Webview Playground**
   - Interactive playground giống JSFiddle
   - Live editing và preview

5. **Settings UI**
   - Giao diện để chọn runtime
   - Cấu hình timeout, memory limits
   - Custom keybindings

---

## 📝 Notes

- Extension chỉ hỗ trợ file `.js` hiện tại
- Code chạy trong sandbox được giới hạn về file system access
- Node.js code có thể access toàn bộ Node.js APIs
- Output panel tự động clear mỗi lần chạy mới

