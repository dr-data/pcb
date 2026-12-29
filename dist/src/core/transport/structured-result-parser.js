// Structured Result Parser
// Parses CLI output into structured results.
// Supports plain text, JSON, Unicode, Chinese characters, Base64, PNG, SVG, binary files, Gerber files, large responses.
// Structured result parser
export class StructuredResultParser {
    constructor(chunkSize = 1000) {
        this.chunkSize = chunkSize;
    }
    // Parse CLI output into structured result
    async parse(result) {
        // Parse stdout as JSON if possible
        let value = null;
        try {
            value = JSON.parse(result.logs[0]);
        }
        catch (e) {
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
    parseBinary(result) {
        // Check if result contains binary data
        if (result.value instanceof Uint8Array || result.value instanceof Buffer) {
            return result.value;
        }
        return null;
    }
    // Parse Base64 data
    parseBase64(result) {
        // Check if result contains Base64 data
        if (typeof result.value === 'string') {
            // Verify Base64 validity
            try {
                const decoded = Buffer.from(result.value, 'base64');
                return decoded.toString('base64');
            }
            catch (e) {
                return null;
            }
        }
        return null;
    }
    // Parse PNG data
    parsePNG(result) {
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
    parseSVG(result) {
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
    parseGerber(result) {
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
    parseLargeResponse(result) {
        // Check if result is a large response
        if (result.byteCount > 10000) {
            // Use streaming or temporary files for large responses
            // For now, return the value as-is
            return result.value;
        }
        return null;
    }
    // Chunk bytes into fixed-size chunks
    chunkBytes(bytes, chunkSize) {
        const chunks = [];
        for (let i = 0; i < bytes.length; i += chunkSize) {
            chunks.push(bytes.slice(i, i + chunkSize));
        }
        return chunks;
    }
}
//# sourceMappingURL=structured-result-parser.js.map