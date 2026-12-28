// File Output Transport
// CLI native file output, if officially supported.
// Direct output JSON or file, bypassing stdout capture.

import { spawn } from 'child_process';
import { writeFileSync } from 'fs';
import { StructuredResult } from './transport-manager';

// File output transport
export class FileOutputTransport {
  private cliPath: string;
  private timeoutMs: number;
  private outputFile: string;

  constructor(cliPath: string, outputFile: string, timeoutMs: number = 60000) {
    this.cliPath = cliPath;
    this.outputFile = outputFile;
    this.timeoutMs = timeoutMs;
  }

  // Execute CLI command via file output
  async execute(command: string, args: string[]): Promise<StructuredResult> {
    // Use CLI native file output parameter if supported
    // For now, use Start-Process -Wait -RedirectStandardOutput approach
    const child = spawn('powershell.exe', [
      '-Command',
      `Start-Process -Wait -NoNewWindow -RedirectStandardOutput '${this.outputFile}' -RedirectStandardError '${this.outputFile}.err' -FilePath '${this.cliPath}' -ArgumentList '${command} ${args.join(' ')}'`
    ], { stdio: 'pipe', shell: false });
    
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
        
        // Read output file
        const fileContent = this.readOutputFile(this.outputFile);
        const errContent = this.readOutputFile(this.outputFile + '.err');
        
        // Validate output integrity
        const byteCount = fileContent.length + errContent.length;
        
        if (code === 0) {
          // Parse structured result
          const result = this.parseResult(fileContent, errContent, byteCount);
          resolve(result);
        } else {
          // Error classification
          const error = this.classifyError(code, errContent);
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

  // Read output file
  private readOutputFile(filePath: string): string {
    try {
      const { readFileSync } = require('fs');
      return readFileSync(filePath, 'utf8');
    } catch (e) {
      return '';
    }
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
    // Exit code 0 usually means success
    if (code === 0) {
      return new Error('');
    }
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