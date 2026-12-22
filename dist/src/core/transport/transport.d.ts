export interface TransportRequest {
    sessionId: string;
    code: string;
    args?: Record<string, any>;
    timeoutMs: number;
    requestId: string;
}
export interface TransportResponse {
    requestId: string;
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
export interface BinaryPayload {
    requestId: string;
    totalLength: number;
    chunks: Uint8Array[];
    checksum: string;
    format: 'png' | 'pdf' | 'gerber' | 'zip' | 'unknown';
}
export interface TransportError {
    code: string;
    requestId: string;
    message: string;
    suggestedAction: string;
}
export declare class ReliableTransport {
    private cliPath;
    private timeoutMs;
    constructor(cliPath: string, timeoutMs: number);
    invoke(request: TransportRequest): Promise<TransportResponse>;
    extractBinary(request: TransportRequest): Promise<BinaryPayload>;
    handleDownloadDialog(request: TransportRequest): Promise<TransportResponse>;
}
//# sourceMappingURL=transport.d.ts.map