// CLI output capture test
// Test Node.js spawn with stdio:'pipe' to capture stdout from lceda-pro.exe

import { spawn } from 'child_process';

const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';

// Test 1: Simple string payload
const child = spawn(cliPath, ['doctor'], { stdio: 'pipe' });

let stdout = '';
let stderr = '';

child.stdout.on('data', (data) => {
  stdout += data.toString();
});

child.stderr.on('data', (data) => {
  stderr += data.toString();
});

child.on('close', (code) => {
  console.log('Exit code:', code);
  console.log('Stdout:', stdout);
  console.log('Stderr:', stderr);
});
