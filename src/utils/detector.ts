/**
 * Detects whether the code should run in Node.js runtime or JavaScript sandbox
 * @param code - The code to analyze
 * @returns 'node' if Node.js runtime is needed, 'sandbox' for pure JavaScript
 */
export function detectScriptType(code: string): 'node' | 'sandbox' {
	// Patterns that indicate Node.js code
	const nodePatterns = [
		/\brequire\s*\(/,           // require(...)
		/\bmodule\.exports\b/,      // module.exports
		/\bexports\./,               // exports.xxx
		/\bprocess\./,               // process.argv, process.env, etc.
		/\b__dirname\b/,            // __dirname
		/\b__filename\b/,           // __filename
	];

	// Check if any Node.js pattern is found
	for (const pattern of nodePatterns) {
		if (pattern.test(code)) {
			return 'node';
		}
	}

	// Default to sandbox for pure JavaScript
	return 'sandbox';
}

