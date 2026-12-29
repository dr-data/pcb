// CLI output capture experiment with new CLI executable (6.4.25)
// Controlled payload sequence to establish the mechanism
// Hypothesis: --code-file works while pipe/redirect fails

import { spawn } from 'child_process';
import { writeFileSync } from 'fs';

const cliPath = 'C:\\Users\\TESTING\\pcb-worktree\\lceda-windows-x64-6.4.25.exe';
const sessionId = '4c597c0a-54be-4b1f-9794-61a1a09170cc';
const codeFile = 'C:\\Users\\TESTING\\pcb\\step16_inspect_export_runtime.js';
const outputFile = 'C:\\Users\\TESTING\\pcb\\cli_capture_experiment_new_output.txt';

// Test 1: --code-file invocation (the working mechanism)
const child1 = spawn(cliPath, [
  'invoke',
  '--session', sessionId,
  '--code-file', codeFile,
  '--timeout', '60000'
], { stdio: 'pipe' });

let stdout1 = '';
let stderr1 = '';

child1.stdout.on('data', (data) => {
  stdout1 += data.toString();
});

child1.stderr.on('data', (data) => {
  stderr1 += data.toString();
});

child1.on('close', (code) => {
  // Write output to file
  writeFileSync(outputFile, JSON.stringify({
    exitCode: code,
    stdout: stdout1,
    stderr: stderr1,
  }, null, 2));
  
  console.log('Exit code:', code);
  console.log('Stdout:', stdout1);
  console.log('Stderr:', stderr1);
});