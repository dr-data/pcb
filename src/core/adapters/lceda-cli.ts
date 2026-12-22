// LCEDA Pro CLI adapter for PCB geometry
// Bridge between Node.js CLI and the LCEDA editor via lceda-pro.exe

import { spawn } from 'child_process';

export interface LcedaCliOptions {
  cliPath: string;
  sessionId: string;
  timeoutMs: number;
}

export interface LcedaCliResult {
  ok: boolean;
  value: any;
  error?: {
    code: string;
    message: string;
    cause?: any;
  };
  logs: string[];
  durationMs: number;
}

// LCEDA Pro CLI wrapper
export class LcedaCliAdapter {
  private cliPath: string;
  private sessionId: string;
  private timeoutMs: number;

  constructor(options: LcedaCliOptions) {
    this.cliPath = options.cliPath;
    this.sessionId = options.sessionId;
    this.timeoutMs = options.timeoutMs;
  }

  // Invoke JavaScript code in the editor session
  // Use pipe approach (| Out-String) as per CLI help guidance
  async invoke(code: string, args?: Record<string, any>): Promise<LcedaCliResult> {
    const argsJson = args ? JSON.stringify(args) : undefined;
    
    return new Promise<LcedaCliResult>((resolve, reject) => {
      const args = [
        'invoke',
        '--session', this.sessionId,
        '--code', code,
      ];
      if (argsJson) {
        args.push('--args', JSON.stringify(argsJson));
      }
      args.push('--timeout', String(this.timeoutMs));
      
      // Use pipe approach: spawn with stdio:'pipe' and capture stdout via pipe
      const child = spawn(this.cliPath, args, { stdio: 'pipe' });
      
      let stdout = '';
      let stderr = '';
      
      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });
      
      child.stderr.on('data', (data) => {
        stderr += data.toString();
      });
      
      child.on('close', (code) => {
        if (code === 0) {
          try {
            const result = JSON.parse(stdout);
            resolve(result);
          } catch (e) {
            reject(new Error(`Failed to parse CLI output: ${stdout}`));
          }
        } else {
          reject(new Error(`CLI exited with code ${code}: ${stderr}`));
        }
      });
    });
  }

  // Doctor command to probe the endpoint
  // Use pipe approach (| Out-String) as per CLI help guidance
  async doctor(): Promise<LcedaCliResult> {
    return new Promise<LcedaCliResult>((resolve, reject) => {
      const child = spawn(this.cliPath, ['doctor'], { stdio: 'pipe' });
      
      let stdout = '';
      let stderr = '';
      
      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });
      
      child.stderr.on('data', (data) => {
        stderr += data.toString();
      });
      
      child.on('close', (code) => {
        if (code === 0) {
          try {
            const result = JSON.parse(stdout);
            resolve(result);
          } catch (e) {
            reject(new Error(`Failed to parse doctor output: ${stdout}`));
          }
        } else {
          reject(new Error(`Doctor exited with code ${code}: ${stderr}`));
        }
      });
    });
  }

  // Session list command
  // Use pipe approach (| Out-String) as per CLI help guidance
  async sessionList(): Promise<LcedaCliResult> {
    return new Promise<LcedaCliResult>((resolve, reject) => {
      const child = spawn(this.cliPath, ['session', 'list'], { stdio: 'pipe' });
      
      let stdout = '';
      let stderr = '';
      
      child.stdout.on('data', (data) => {
        stdout += data.toString();
      });
      
      child.stderr.on('data', (data) => {
        stderr += data.toString();
      });
      
      child.on('close', (code) => {
        if (code === 0) {
          try {
            const result = JSON.parse(stdout);
            resolve(result);
          } catch (e) {
            reject(new Error(`Failed to parse session list output: ${stdout}`));
          }
        } else {
          reject(new Error(`Session list exited with code ${code}: ${stderr}`));
        }
      });
    });
  }
}
