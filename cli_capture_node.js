// CLI output capture via Node.js spawn
// Test Node.js spawn with stdio:'pipe' to capture stdout from lceda-pro.exe

import { spawn } from 'child_process';
import { writeFileSync } from 'fs';

const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
const outputFile = 'C:\\Users\\TESTING\\pcb\\cli_output.txt';

// Spawn CLI with stdio:'pipe'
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
  // Write output to file
  writeFileSync(outputFile, JSON.stringify({
    exitCode: code,
    stdout: stdout,
    stderr: stderr,
  }, null, 2));
  
  console.log('Exit code:', code);
  console.log('Stdout:', stdout);
  console.log('Stderr:', stderr);
});
