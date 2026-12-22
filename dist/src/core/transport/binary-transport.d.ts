export interface FileExtractionResult {
    name: string;
    mimeType: string;
    bytes: Uint8Array;
    byteLength: number;
    checksum: string;
    chunkCount: number;
    chunks: Uint8Array[];
}
export interface BinaryTransportPayload {
    requestId: string;
    totalLength: number;
    expectedChunkCount: number;
    chunks: Uint8Array[];
    checksum: string;
    format: 'png' | 'pdf' | 'gerber' | 'zip' | 'csv' | 'xlsx' | 'unknown';
    encoding: 'base64-independent' | 'base64-continuous';
}
export interface BinaryTransportError {
    code: string;
    requestId: string;
    message: string;
    suggestedAction: string;
}
export declare class FileExtractionService {
    extract(source: any): Promise<FileExtractionResult>;
}
export declare class UnifiedBinaryTransport {
    private chunkSize;
    private encoding;
    constructor(chunkSize: number, encoding: 'base64-independent' | 'base64-continuous');
    encodePayload(payload: BinaryTransportPayload): string;
    decodePayload(encoded: string): BinaryTransportPayload;
    validateChunks(payload: BinaryTransportPayload): boolean;
}
//# sourceMappingURL=binary-transport.d.ts.map