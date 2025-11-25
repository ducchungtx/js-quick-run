import * as vscode from 'vscode';
import { detectScriptType } from './utils/detector';
import { runSandboxCode } from './runner/sandboxRunner';
import { runNodeCode } from './runner/nodeRunner';

// Output channel for displaying results
let outputChannel: vscode.OutputChannel;

/**
 * Get the selected text from the active editor
 */
function getSelectedText(): string | null {
	const editor = vscode.window.activeTextEditor;
	if (!editor) {
		return null;
	}

	const selection = editor.selection;
	if (selection.isEmpty) {
		return null;
	}

	return editor.document.getText(selection);
}

/**
 * Get the entire content of the active file
 */
function getActiveFileContent(): string | null {
	const editor = vscode.window.activeTextEditor;
	if (!editor) {
		return null;
	}

	return editor.document.getText();
}

/**
 * Run code with appropriate runner based on detection
 */
async function runCode(code: string) {
	if (!code || code.trim().length === 0) {
		vscode.window.showWarningMessage('No code to run');
		return;
	}

	// Clear previous output
	outputChannel.clear();
	outputChannel.show(true);
	outputChannel.appendLine('=== JS Quick Run Output ===');
	outputChannel.appendLine('');

	// Detect script type
	const scriptType = detectScriptType(code);
	outputChannel.appendLine(`Detected: ${scriptType === 'node' ? 'Node.js' : 'JavaScript Sandbox'}`);
	outputChannel.appendLine('');

	// Run with appropriate runner
	if (scriptType === 'node') {
		await runNodeCode(code, outputChannel);
	} else {
		await runSandboxCode(code, outputChannel);
	}
}

/**
 * Activate extension
 */
export function activate(context: vscode.ExtensionContext) {
	console.log('JS Quick Run extension is now active!');

	// Create output channel
	outputChannel = vscode.window.createOutputChannel('JS Quick Run Output');

	// Register command: Run Selection
	const runSelectionCommand = vscode.commands.registerCommand('jsQuickRun.runSelection', async () => {
		const selectedText = getSelectedText();
		if (!selectedText) {
			vscode.window.showWarningMessage('Please select some code to run');
			return;
		}
		await runCode(selectedText);
	});

	// Register command: Run File
	const runFileCommand = vscode.commands.registerCommand('jsQuickRun.runFile', async () => {
		const fileContent = getActiveFileContent();
		if (!fileContent) {
			vscode.window.showWarningMessage('No active file to run');
			return;
		}
		await runCode(fileContent);
	});

	// Add to subscriptions
	context.subscriptions.push(runSelectionCommand);
	context.subscriptions.push(runFileCommand);
	context.subscriptions.push(outputChannel);
}

/**
 * Deactivate extension
 */
export function deactivate() {
	if (outputChannel) {
		outputChannel.dispose();
	}
}
