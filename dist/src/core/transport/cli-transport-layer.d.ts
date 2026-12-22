type TransportType = 'native-process' | 'cmd-redirect' | 'file-output' | 'conpty' | 'powershell';
interface TransportCapability {
    type: TransportType;
    stdoutCapture: boolean;
    stderrCapture: boolean;
    binarySupport: boolean;
    encoding: string;
    verified: boolean;
}
interface OutputIntegrityResult {
    valid: boolean;
    byteLength: number;
    encoding: string;
    checksum?: string;
    truncationDetected: boolean;
    errorClassification?: string;
}
interface StructuredResult {
    output: string | Buffer;
    exitCode: number;
    stderr: string;
    integrity: OutputIntegrityResult;
    durationMs: number;
}
export declare class CLITransportLayer {
    private cliPath;
    private selectedTransport;
    private capabilities;
    private cache;
    constructor(cliPath: string);
    detectCapabilities(): Promise<Map<TransportType, TransportCapability>>;
    execute(command: string): Promise<StructuredResult>;
    executeNativeProcess(command: string): Promise<StructuredResult>;
    executeCmdRedirect(command: string): Promise<StructuredResult>;
    executeFileOutput(command: string): Promise<StructuredResult>;
    executeConPTY(command: string): Promise<StructuredResult>;
    executePowerShell(command: string): Promise<StructuredResult>;
    validateOutputIntegrity(output: string): Promise<OutputIntegrityResult>;
    selectTransport(): Promise<TransportType>;
    cacheCapabilities(): Promise<Map<TransportType, TransportCapability>>;
}
export declare class CLITransportDiagnostic {
    private cliPath;
    private transportLayer;
    constructor(cliPath: string);
    doctor(): Promise<string>;
    transportInspect(): Promise<string>;
    transportTest(): Promise<string>;
    transportBenchmark(): Promise<string>;
}
export {};
//# sourceMappingURL=cli-transport-layer.d.ts.map