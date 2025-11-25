import * as vscode from 'vscode';
import * as vm from 'vm';

/**
 * Runs JavaScript code in a sandboxed VM environment
 * @param code - The JavaScript code to execute
 * @param outputChannel - VS Code output channel to display results
 */
export async function runSandboxCode(
	code: string,
	outputChannel: vscode.OutputChannel
): Promise<void> {
	try {
		// Capture console output
		const output: string[] = [];
		const errors: string[] = [];

		// Create a context with custom console
		const context = vm.createContext({
			console: {
				log: (...args: any[]) => {
					output.push(args.map(arg => 
						typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
					).join(' '));
				},
				error: (...args: any[]) => {
					errors.push(args.map(arg => 
						typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
					).join(' '));
				},
				warn: (...args: any[]) => {
					output.push('⚠ ' + args.map(arg => 
						typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
					).join(' '));
				},
				info: (...args: any[]) => {
					output.push('ℹ ' + args.map(arg => 
						typeof arg === 'object' ? JSON.stringify(arg, null, 2) : String(arg)
					).join(' '));
				},
			},
			// Add common globals
			setTimeout,
			setInterval,
			clearTimeout,
			clearInterval,
			Buffer,
			JSON,
			Math,
			Date,
			RegExp,
			Error,
			TypeError,
			ReferenceError,
			SyntaxError,
		});

		// Execute code in sandbox
		const script = new vm.Script(code);

		script.runInContext(context, {
			timeout: 5000, // 5 second timeout
		});

		// Display output
		if (output.length > 0) {
			outputChannel.appendLine(output.join('\n'));
		}

		if (errors.length > 0) {
			outputChannel.appendLine('--- Errors ---');
			outputChannel.appendLine(errors.join('\n'));
		}

	} catch (error: any) {
		// Handle execution errors
		if (error.message.includes('Script execution timed out')) {
			outputChannel.appendLine('Error: Script execution timed out (5 seconds)');
		} else {
			outputChannel.appendLine(`Error: ${error.message}`);
			if (error.stack) {
				outputChannel.appendLine(error.stack);
			}
		}
	}
}

