import * as vscode from 'vscode';
import * as fs from 'fs';
import * as path from 'path';
import * as os from 'os';
import { spawn } from 'child_process';

/**
 * Runs Node.js code by creating a temporary file and executing it
 * @param code - The Node.js code to execute
 * @param outputChannel - VS Code output channel to display results
 */
export async function runNodeCode(
	code: string,
	outputChannel: vscode.OutputChannel
): Promise<void> {
	const tempDir = os.tmpdir();
	const tempFile = path.join(tempDir, `js-quick-run-${Date.now()}.js`);

	try {
		// Write code to temporary file
		fs.writeFileSync(tempFile, code, 'utf8');

		// Spawn Node.js process
		const nodeProcess = spawn('node', [tempFile], {
			cwd: vscode.workspace.workspaceFolders?.[0]?.uri.fsPath || process.cwd(),
		});

		let stdout = '';
		let stderr = '';

		// Capture stdout
		nodeProcess.stdout.on('data', (data) => {
			stdout += data.toString();
		});

		// Capture stderr
		nodeProcess.stderr.on('data', (data) => {
			stderr += data.toString();
		});

		// Handle process completion
		nodeProcess.on('close', (code) => {
			// Display output
			if (stdout) {
				outputChannel.appendLine(stdout);
			}

			if (stderr) {
				outputChannel.appendLine('--- Errors ---');
				outputChannel.appendLine(stderr);
			}

			if (code !== 0 && !stderr) {
				outputChannel.appendLine(`Process exited with code ${code}`);
			}

			// Cleanup temporary file
			try {
				if (fs.existsSync(tempFile)) {
					fs.unlinkSync(tempFile);
				}
			} catch (cleanupError) {
				// Ignore cleanup errors
			}
		});

		// Handle process errors
		nodeProcess.on('error', (error) => {
			outputChannel.appendLine(`Error: ${error.message}`);
			
			// Cleanup on error
			try {
				if (fs.existsSync(tempFile)) {
					fs.unlinkSync(tempFile);
				}
			} catch (cleanupError) {
				// Ignore cleanup errors
			}
		});

		// Set timeout to kill process if it runs too long
		const timeout = setTimeout(() => {
			if (!nodeProcess.killed) {
				nodeProcess.kill();
				outputChannel.appendLine('Error: Process execution timed out (10 seconds)');
				
				// Cleanup
				try {
					if (fs.existsSync(tempFile)) {
						fs.unlinkSync(tempFile);
					}
				} catch (cleanupError) {
					// Ignore cleanup errors
				}
			}
		}, 10000); // 10 second timeout

		nodeProcess.on('close', () => {
			clearTimeout(timeout);
		});

	} catch (error: any) {
		outputChannel.appendLine(`Error: ${error.message}`);
		
		// Cleanup on error
		try {
			if (fs.existsSync(tempFile)) {
				fs.unlinkSync(tempFile);
			}
		} catch (cleanupError) {
			// Ignore cleanup errors
		}
	}
}

