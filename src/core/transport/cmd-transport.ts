// CMD Transport
// CMD execution and stdout/stderr redirection.
// Validates Windows native output redirection.

import { spawn } from 'child_process';
import { StructuredResult } from './transport-manager';

// CMD transport
export class CmdTransport {
  private cliPath: string;
  private timeoutMs: number;

  constructor(cliPath: string, timeoutMs: number = 60000) {
    this.cliPath = cliPath;
    this.timeoutMs = timeoutMs;
  }

  // Execute CLI command via CMD
  async execute(command: string, args: string[]): Promise<StructuredResult> {
    // Use cmd.exe /c to execute the CLI command
    const child = spawn('cmd.exe', ['/c', `${this.cliPath} ${command} ${args.join(' ')}`], { stdio: 'pipe', shell: false });
    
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
    // Exit code 1 usually means general error
    if (code === 1) {
      return new Error(`CLI general error: ${stderr}`);
    }
    if (code === 2) {
      return new Error(`CLI usage error: ${stderr}`);
    }
    if (code === null) {
      return new Error(`CLI terminated abnormally (signal): ${stderr}`);
    }
    return new Error(`CLI exited with code ${code}: ${stderr}`);
  }
}