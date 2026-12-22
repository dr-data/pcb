// CLI invocation via Node.js spawn
// Spawn lceda-pro.exe with stdio:'pipe' to capture stdout

import { spawn } from 'child_process';
import { writeFileSync } from 'fs';

const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
const sessionId = '4c597c0a-54be-4b1f-9794-61a1a09170cc';
const codeFile = 'C:\\Users\\TESTING\\pcb\\step16_inspect_export_runtime.js';
const outputFile = 'C:\\Users\\TESTING\\pcb\\inspect_export_output.txt';

// Spawn CLI with stdio:'pipe'
const child = spawn(cliPath, [
  'invoke',
  '--session', sessionId,
  '--code-file', codeFile,
  '--timeout', '60000'
], { stdio: 'pipe' });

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
