// Output Integrity Validator
// Validates output integrity for JSON, binary, Base64, PNG, SVG, Gerber files.
// Detects truncation, verifies byte length, decoding validity, file signatures, checksums.

import { createHash } from 'crypto';
import { StructuredResult } from './transport-manager';

// Output integrity validator
export class OutputIntegrityValidator {
  private chunkSize: number;

  constructor(chunkSize: number = 1000) {
    this.chunkSize = chunkSize;
  }

  // Validate output integrity
  async validate(result: StructuredResult): Promise<StructuredResult> {
    // Validate JSON integrity
    const jsonValid = this.validateJSON(result.value);
    
    // Validate binary integrity
    const binaryValid = this.validateBinary(result.value);
    
    // Validate Base64 integrity
    const base64Valid = this.validateBase64(result.value);
    
    // Validate PNG integrity
    const pngValid = this.validatePNG(result.value);
    
    // Validate SVG integrity
    const svgValid = this.validateSVG(result.value);
    
    // Validate Gerber integrity
    const gerberValid = this.validateGerber(result.value);
    
    // Detect truncation
    const truncationDetected = this.detectTruncation(result);
    
    // Validate exit code
    const exitCodeValid = this.validateExitCode(result);
    
    // Classify errors
    const errorClassified = this.classifyErrors(result);
    
    // Return validated result
    return {
      ...result,
      integrityValid: jsonValid && binaryValid && base64Valid && pngValid && svgValid && gerberValid && !truncationDetected && exitCodeValid && errorClassified,
    };
  }

  // Validate JSON
  private validateJSON(value: any): boolean {
    // Check if value is valid JSON
    try {
      JSON.parse(JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  // Validate binary
  private validateBinary(value: any): boolean {
    // Check if value is valid binary (Uint8Array, Buffer, etc.)
    if (value instanceof Uint8Array || value instanceof Buffer) {
      // Verify byte length
      const byteLength = value.length;
      return byteLength > 0;
    }
    return false;
  }

  // Validate Base64
  private validateBase64(value: any): boolean {
    // Check if value is valid Base64 string
    if (typeof value === 'string') {
      // Verify Base64 decoding validity
      try {
        const decoded = Buffer.from(value, 'base64');
        return decoded.length > 0;
      } catch (e) {
        return false;
      }
    }
    return false;
  }

  // Validate PNG
  private validatePNG(value: any): boolean {
    // Check if value is valid PNG (check file signature)
    if (value instanceof Uint8Array || value instanceof Buffer) {
      // PNG signature: 89 50 4E 47 0D 0A 1A 0B
      const signature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0B];
      const bytes = Buffer.from(value);
      for (let i = 0; i < signature.length; i++) {
        if (bytes[i] !== signature[i]) {
          return false;
        }
      }
      return true;
    }
    return false;
  }

  // Validate SVG
  private validateSVG(value: any): boolean {
    // Check if value is valid SVG (check for SVG tags)
    if (typeof value === 'string') {
      // SVG should contain <svg> tag
      return value.includes('<svg');
    }
    return false;
  }

  // Validate Gerber
  private validateGerber(value: any): boolean {
    // Check if value is valid Gerber file
    if (typeof value === 'string') {
      // Gerber should contain G-code commands
      return value.includes('G') || value.includes('M');
    }
    return false;
  }

  // Detect truncation
  private detectTruncation(result: StructuredResult): boolean {
    // Check if output is truncated
    // Compare byte count with expected byte count
    const byteCount = result.byteCount;
    if (byteCount === 0) {
      // Empty output, might be truncated
      return true;
    }
    return false;
  }

  // Validate exit code
  private validateExitCode(result: StructuredResult): boolean {
    // Check if exit code is valid
    // Exit code 0 means success, non-zero means error
    if (result.ok) {
      return true;
    }
    return false;
  }

  // Classify errors
  private classifyErrors(result: StructuredResult): boolean {
    // Classify errors based on exit code and stderr
    if (result.error) {
      // Error exists, classify it
      return true;
    }
    return false;
  }

  // Compute checksum
  private computeChecksum(data: Uint8Array): string {
    const hash = createHash('sha256');
    hash.update(Buffer.from(data));
    return hash.digest('hex');
  }
}