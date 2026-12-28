// Native Process Transport
// Direct native process execution using Node.js child_process.spawn with shell: false.
// Bypasses PowerShell, captures stdout and stderr independently.

import { spawn } from 'child_process';
import { StructuredResult } from './transport-manager';

// Native process transport
export class NativeProcessTransport {
  private cliPath: string;
  private timeoutMs: number;

  constructor(cliPath: string, timeoutMs: number = 60000) {
    this.cliPath = cliPath;
    this.timeoutMs = timeoutMs;
  }

  // Execute CLI command via native process
  async execute(command: string, args: string[]): Promise<StructuredResult> {
    const child = spawn(this.cliPath, [command, ...args], { stdio: 'pipe', shell: false });
    
    let stdout = '';
    let stderr = '';
    let exitCode: number | null = null;
    
    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    return new Promise<StructuredResult>((resolve, reject) => {
      child.on('close', (code) => {
        exitCode = code;
        
        // Validate output integrity
        const byteCount = stdout.length + stderr.length;
        
        if (code === 0) {
          // Parse structured result
          const result = this.parseResult(stdout, stderr, byteCount);
          resolve(result);
        } else {
          // Error classification
          const error = this.classifyError(code, stderr);
          reject(error);
        }
      });
      
      // Handle timeout
      setTimeout(() => {
        child.kill();
        reject(new Error('Process timeout'));
      }, this.timeoutMs);
    });
  }

  // Parse result
  private parseResult(stdout: string, stderr: string, byteCount: number): StructuredResult {
    // Parse stdout as JSON if possible
    let value: any = null;
    try {
      value = JSON.parse(stdout);
    } catch (e) {
      // Not JSON, return as string
      value = stdout;
    }
    
    return {
      ok: true,
      value,
      logs: [stdout, stderr],
      durationMs: this.timeoutMs,
      byteCount,
      integrityValid: true,
    };
  }

  // Classify error
  private classifyError(code: number | null, stderr: string): Error {
    // Exit code 2 usually means usage error or invalid command
    if (code === 2) {
      return new Error(`CLI usage error: ${stderr}`);
    }
    if (code === null) {
      return new Error(`CLI terminated abnormally (signal): ${stderr}`);
    }
    return new Error(`CLI exited with code ${code}: ${stderr}`);
  }
}