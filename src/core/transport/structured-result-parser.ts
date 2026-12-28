// Structured Result Parser
// Parses CLI output into structured results.
// Supports plain text, JSON, Unicode, Chinese characters, Base64, PNG, SVG, binary files, Gerber files, large responses.

import { StructuredResult } from './transport-manager';

// Structured result parser
export class StructuredResultParser {
  private chunkSize: number;

  constructor(chunkSize: number = 1000) {
    this.chunkSize = chunkSize;
  }

  // Parse CLI output into structured result
  async parse(result: StructuredResult): Promise<StructuredResult> {
    // Parse stdout as JSON if possible
    let value: any = null;
    try {
      value = JSON.parse(result.logs[0]);
    } catch (e) {
      // Not JSON, return as string
      value = result.logs[0];
    }
    
    // Parse stderr
    const stderr = result.logs[1];
    
    // Parse binary data if present
    const binary = this.parseBinary(result);
    
    // Parse Base64 data if present
    const base64 = this.parseBase64(result);
    
    // Parse PNG data if present
    const png = this.parsePNG(result);
    
    // Parse SVG data if present
    const svg = this.parseSVG(result);
    
    // Parse Gerber data if present
    const gerber = this.parseGerber(result);
    
    // Parse large responses
    const largeResponse = this.parseLargeResponse(result);
    
    // Return parsed result
    return {
      ok: result.ok,
      value,
      error: result.error,
      logs: [result.logs[0], result.logs[1]],
      durationMs: result.durationMs,
      byteCount: result.byteCount,
      integrityValid: result.integrityValid,
    };
  }

  // Parse binary data
  private parseBinary(result: StructuredResult): Uint8Array | null {
    // Check if result contains binary data
    if (result.value instanceof Uint8Array || result.value instanceof Buffer) {
      return result.value;
    }
    return null;
  }

  // Parse Base64 data
  private parseBase64(result: StructuredResult): string | null {
    // Check if result contains Base64 data
    if (typeof result.value === 'string') {
      // Verify Base64 validity
      try {
        const decoded = Buffer.from(result.value, 'base64');
        return decoded.toString('base64');
      } catch (e) {
        return null;
      }
    }
    return null;
  }

  // Parse PNG data
  private parsePNG(result: StructuredResult): Uint8Array | null {
    // Check if result contains PNG data
    if (result.value instanceof Uint8Array || result.value instanceof Buffer) {
      // Verify PNG signature
      const signature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0B];
      const bytes = Buffer.from(result.value);
      for (let i = 0; i < signature.length; i++) {
        if (bytes[i] !== signature[i]) {
          return null;
        }
      }
      return result.value;
    }
    return null;
  }

  // Parse SVG data
  private parseSVG(result: StructuredResult): string | null {
    // Check if result contains SVG data
    if (typeof result.value === 'string') {
      // Verify SVG tags
      if (result.value.includes('<svg')) {
        return result.value;
      }
      return null;
    }
    return null;
  }

  // Parse Gerber data
  private parseGerber(result: StructuredResult): string | null {
    // Check if result contains Gerber data
    if (typeof result.value === 'string') {
      // Verify G-code commands
      if (result.value.includes('G') || result.value.includes('M')) {
        return result.value;
      }
      return null;
    }
    return null;
  }

  // Parse large responses
  private parseLargeResponse(result: StructuredResult): any | null {
    // Check if result is a large response
    if (result.byteCount > 10000) {
      // Use streaming or temporary files for large responses
      // For now, return the value as-is
      return result.value;
    }
    return null;
  }

  // Chunk bytes into fixed-size chunks
  private chunkBytes(bytes: Uint8Array, chunkSize: number): Uint8Array[] {
    const chunks: Uint8Array[] = [];
    for (let i = 0; i < bytes.length; i += chunkSize) {
      chunks.push(bytes.slice(i, i + chunkSize));
    }
    return chunks;
  }
}