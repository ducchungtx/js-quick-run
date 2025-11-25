# JS Quick Run – Architecture

## 🏗️ Kiến trúc tổng quan

Extension JS Quick Run được thiết kế với kiến trúc modular, tách biệt các thành phần logic để dễ bảo trì và mở rộng.

## 📁 Cấu trúc thư mục

```
js-quick-run/
│
├── src/
│   ├── extension.ts          # Entry point, đăng ký commands
│   ├── runner/
│   │   ├── nodeRunner.ts     # Node.js execution engine
│   │   └── sandboxRunner.ts  # JavaScript sandbox execution engine
│   └── utils/
│       └── detector.ts        # Code type detection logic
│
├── docs/                      # Tài liệu dự án
│   ├── PROJECT_OVERVIEW.md
│   ├── DEVELOPMENT_ROADMAP.md
│   └── ARCHITECTURE.md
│
├── package.json               # Extension manifest
├── tsconfig.json              # TypeScript configuration
├── esbuild.js                 # Build configuration
└── README.md                  # User documentation
```

## 🔧 Các thành phần chính

### 1. extension.ts

**Vai trò:** Entry point của extension, quản lý lifecycle và đăng ký commands.

**Trách nhiệm:**
- Khởi tạo OutputChannel
- Đăng ký commands với VS Code API
- Xử lý activation và deactivation
- Lấy code từ editor (selection hoặc entire file)
- Điều phối việc chạy code thông qua detector và runners

**API sử dụng:**
- `vscode.commands.registerCommand()`
- `vscode.window.createOutputChannel()`
- `vscode.window.activeTextEditor`
- `vscode.workspace`

### 2. detector.ts

**Vai trò:** Phân tích code để xác định loại script (Node.js hay JavaScript thuần).

**Trách nhiệm:**
- Quét code để tìm các pattern đặc trưng của Node.js
- Return loại runner phù hợp: `'node'` hoặc `'sandbox'`

**Patterns cần phát hiện:**
- `require(...)`
- `module.exports`
- `exports.`
- `process.` (process.argv, process.env, etc.)
- `__dirname`
- `__filename`
- `global.` (có thể là Node.js specific)

**Interface:**
```typescript
function detectScriptType(code: string): 'node' | 'sandbox'
```

### 3. nodeRunner.ts

**Vai trò:** Thực thi code Node.js bằng cách chạy qua Node.js runtime.

**Trách nhiệm:**
- Tạo temporary file từ code
- Spawn Node.js process để chạy file
- Capture stdout, stderr
- Xử lý errors
- Cleanup temporary file
- Return kết quả execution

**Implementation approach:**
- Sử dụng `child_process.spawn()` hoặc `exec()`
- Tạo file trong system temp directory
- Set timeout để tránh infinite loops
- Handle process termination

**Interface:**
```typescript
async function runNodeCode(
  code: string,
  outputChannel: vscode.OutputChannel
): Promise<void>
```

### 4. sandboxRunner.ts

**Vai trò:** Thực thi JavaScript thuần trong sandbox an toàn.

**Trách nhiệm:**
- Tạo VM context
- Capture console.log, console.error
- Thực thi code trong sandbox
- Xử lý errors
- Return kết quả execution

**Implementation approach:**
- Sử dụng Node.js `vm` module
- Override console methods để capture output
- Tạo context với các globals cần thiết
- Handle runtime errors

**Interface:**
```typescript
async function runSandboxCode(
  code: string,
  outputChannel: vscode.OutputChannel
): Promise<void>
```

## 🔄 Flow xử lý

### Flow: Run Selection

```
User selects code
    ↓
Right-click → "JS Quick Run: Run Selection"
    ↓
extension.ts: getSelectedText()
    ↓
detector.ts: detectScriptType(code)
    ↓
    ├─→ 'node' → nodeRunner.ts: runNodeCode()
    └─→ 'sandbox' → sandboxRunner.ts: runSandboxCode()
    ↓
Output to OutputChannel
```

### Flow: Run File

```
User presses Ctrl+Alt+R
    ↓
extension.ts: getActiveFileContent()
    ↓
detector.ts: detectScriptType(code)
    ↓
    ├─→ 'node' → nodeRunner.ts: runNodeCode()
    └─→ 'sandbox' → sandboxRunner.ts: runSandboxCode()
    ↓
Output to OutputChannel
```

## 📦 Package.json Configuration

### Commands

```json
{
  "contributes": {
    "commands": [
      {
        "command": "jsQuickRun.runSelection",
        "title": "Run Selection"
      },
      {
        "command": "jsQuickRun.runFile",
        "title": "Run File"
      }
    ]
  }
}
```

### Context Menu

```json
{
  "contributes": {
    "menus": {
      "editor/context": [
        {
          "command": "jsQuickRun.runSelection",
          "when": "editorHasSelection",
          "group": "jsQuickRun"
        }
      ]
    }
  }
}
```

### Keybindings

```json
{
  "contributes": {
    "keybindings": [
      {
        "command": "jsQuickRun.runFile",
        "key": "ctrl+alt+r",
        "mac": "cmd+alt+r",
        "when": "editorTextFocus && editorLangId == 'javascript'"
      }
    ]
  }
}
```

## 🔒 Security Considerations

### Sandbox Execution

- VM context được tạo với giới hạn để tránh code độc hại
- Không expose file system APIs trong sandbox
- Timeout để tránh infinite loops
- Memory limits (nếu có thể)

### Node.js Execution

- Temporary files được tạo trong system temp directory
- Files được cleanup sau khi chạy
- Process được terminate nếu timeout
- Không cho phép access đến workspace files (trừ khi cần thiết)

## 🚀 Performance Optimization

### Caching

- Cache kết quả detector cho cùng một đoạn code
- Cache VM context nếu có thể

### Resource Management

- Cleanup temporary files ngay sau khi chạy
- Terminate processes khi user cancel
- Limit memory usage

## 🔮 Future Extensibility

Kiến trúc hiện tại cho phép dễ dàng mở rộng:

1. **Thêm runner mới:** Chỉ cần tạo file mới trong `runner/` và đăng ký trong detector
2. **Thêm command mới:** Đăng ký trong `extension.ts` và `package.json`
3. **Thêm settings:** Sử dụng VS Code configuration API
4. **Thêm UI:** Có thể thêm webview hoặc status bar items

