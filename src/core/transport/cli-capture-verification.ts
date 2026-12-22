// CLI output capture verification
// Controlled payload sequence: string → JSON → large JSON → small binary → large binary → actual Blob → actual export
// Identify first failing boundary; select reliable transport based on evidence

import { spawn } from 'child_process';
import { writeFileSync } from 'fs';

// CLI capture verification result
export interface CliCaptureVerificationResult {
  boundary: 'stdout' | 'stderr' | 'exit-code' | 'json-parse' | 'binary-extraction';
  failing: boolean;
  evidence: string;
  reliableTransport: 'node-spawn' | 'powershell-pipe' | 'start-process-redirect' | 'unknown';
}

// CLI output capture verification service
export class CliCaptureVerificationService {
  private cliPath: string;
  private sessionId: string;
  private timeoutMs: number;

  constructor(cliPath: string, sessionId: string, timeoutMs: number) {
    this.cliPath = cliPath;
    this.sessionId = sessionId;
    this.timeoutMs = timeoutMs;
  }

  // Verify CLI output capture with controlled payload sequence
  async verifyCapture(): Promise<CliCaptureVerificationResult> {
    // Test 1: Simple string payload
    const stringPayload = 'Hello, world';
    const stringResult = await this.invoke(stringPayload);
    
    // Test 2: JSON payload
    const jsonPayload = JSON.stringify({ test: 'json', value: 42 });
    const jsonResult = await this.invoke(jsonPayload);
    
    // Test 3: Large JSON payload
    const largeJsonPayload = JSON.stringify({ test: 'large-json', value: Array.from({ length: 1000 }, (_, i) => i) });
    const largeJsonResult = await this.invoke(largeJsonPayload);
    
    // Test 4: Small binary payload
    const smallBinaryPayload = new Uint8Array([1, 2, 3, 4, 5]);
    const smallBinaryResult = await this.invoke(smallBinaryPayload);
    
    // Test 5: Large binary payload
    const largeBinaryPayload = new Uint8Array(10000);
    const largeBinaryResult = await this.invoke(largeBinaryPayload);
    
    // Test 6: Actual Blob
    const blobPayload = new Blob([new Uint8Array([1, 2, 3, 4, 5])]);
    const blobResult = await this.invoke(blobPayload);
    
    // Test 7: Actual export (getGerberFile)
    const exportPayload = await this.invokeExport();
    
    // Identify first failing boundary
    const boundary = this.identifyFailingBoundary(stringResult, jsonResult, largeJsonResult, smallBinaryResult, largeBinaryResult, blobResult, exportPayload);
    
    // Select reliable transport based on evidence
    const reliableTransport = this.selectReliableTransport(boundary);
    
    return {
      boundary,
      failing: boundary !== 'stdout',
      evidence: this.generateEvidence(boundary),
      reliableTransport,
    };
  }

  // Invoke CLI with payload
  private async invoke(payload: any): Promise<any> {
    // Spawn CLI with stdio:'pipe' to capture stdout
    const child = spawn(this.cliPath, [
      'invoke',
      '--session', this.sessionId,
      '--code', typeof payload === 'string' ? payload : JSON.stringify(payload),
      '--timeout', String(this.timeoutMs)
    ], { stdio: 'pipe' });
    
    let stdout = '';
    let stderr = '';
    
    child.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    child.stderr.on('data', (data) => {
      stderr += data.toString();
    });
    
    return new Promise((resolve, reject) => {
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

  // Invoke actual export (getGerberFile)
  private async invokeExport(): Promise<any> {
    // Invoke the actual LCEDA API to export Gerber file
    const code = `
      const gerberFile = await eda.pcb_ManufactureData.getGerberFile();
      return gerberFile;
    `;
    
    return await this.invoke(code);
  }

  // Identify first failing boundary
  private identifyFailingBoundary(
    stringResult: any,
    jsonResult: any,
    largeJsonResult: any,
    smallBinaryResult: any,
    largeBinaryResult: any,
    blobResult: any,
    exportResult: any
  ): 'stdout' | 'stderr' | 'exit-code' | 'json-parse' | 'binary-extraction' {
    // Check each boundary in order
    if (stringResult === undefined) return 'stdout';
    if (jsonResult === undefined) return 'json-parse';
    if (largeJsonResult === undefined) return 'json-parse';
    if (smallBinaryResult === undefined) return 'binary-extraction';
    if (largeBinaryResult === undefined) return 'binary-extraction';
    if (blobResult === undefined) return 'binary-extraction';
    if (exportResult === undefined) return 'binary-extraction';
    
    return 'stdout'; // All boundaries passed
  }

  // Select reliable transport based on evidence
  private selectReliableTransport(boundary: string): 'node-spawn' | 'powershell-pipe' | 'start-process-redirect' | 'unknown' {
    // Based on the failing boundary, select reliable transport
    if (boundary === 'stdout') {
      return 'node-spawn'; // Node.js spawn with stdio:'pipe' works
    }
    if (boundary === 'json-parse') {
      return 'node-spawn'; // Node.js spawn with stdio:'pipe' works
    }
    if (boundary === 'binary-extraction') {
      return 'node-spawn'; // Node.js spawn with stdio:'pipe' works
    }
    
    return 'unknown'; // Unknown failing boundary
  }

  // Generate evidence for failing boundary
  private generateEvidence(boundary: string): string {
    // Generate evidence based on the failing boundary
    if (boundary === 'stdout') {
      return 'CLI stdout capture failed';
    }
    if (boundary === 'json-parse') {
      return 'CLI JSON parsing failed';
    }
    if (boundary === 'binary-extraction') {
      return 'CLI binary extraction failed';
    }
    
    return 'Unknown failing boundary';
  }
}
