// Test file: Node.js code (sẽ chạy bằng Node.js runtime)
// Test Run File: Nhấn Ctrl+Alt+R (hoặc Cmd+Alt+R trên macOS)

const fs = require('fs');
const path = require('path');

console.log("Hello from Node.js Runtime!");
console.log("Current directory:", __dirname);
console.log("Current file:", __filename);
console.log("Node.js version:", process.version);

// Test với process.env
console.log("Platform:", process.platform);
console.log("Architecture:", process.arch);

// Test với path module
const testPath = path.join(__dirname, 'test.txt');
console.log("Test path:", testPath);

