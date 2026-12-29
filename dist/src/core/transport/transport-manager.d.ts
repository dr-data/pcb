export type TransportType = 'native-process' | 'cmd' | 'file-output' | 'conpty' | 'powershell';
export interface TransportCapability {
    type: TransportType;
    available: boolean;
    stdoutCapture: boolean;
    stderrCapture: boolean;
    binarySupport: boolean;
    largeOutputSupport: boolean;
}
export declare class TransportManager {
    private cliPath;
    private capabilityDetector;
    private integrityValidator;
    private resultParser;
    private nativeProcessTransport;
    private cmdTransport;
    private fileOutputTransport;
    private conPTYTransport;
    private selectedTransport;
    private cachedCapabilities;
    constructor(cliPath: string);
    detectTransports(): Promise<Map<TransportType, TransportCapability>>;
    selectTransport(): Promise<TransportType | null>;
    execute(command: string, args: string[]): Promise<StructuredResult>;
    private executeViaTransport;
}
export interface StructuredResult {
    ok: boolean;
    value: any;
    error?: {
        code: string;
        message: string;
        cause?: any;
    };
    logs: string[];
    durationMs: number;
    byteCount: number;
    integrityValid: boolean;
}
//# sourceMappingURL=transport-manager.d.ts.map