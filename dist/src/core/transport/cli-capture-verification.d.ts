export interface CliCaptureVerificationResult {
    boundary: 'stdout' | 'stderr' | 'exit-code' | 'json-parse' | 'binary-extraction';
    failing: boolean;
    evidence: string;
    reliableTransport: 'node-spawn' | 'powershell-pipe' | 'start-process-redirect' | 'unknown';
}
export declare class CliCaptureVerificationService {
    private cliPath;
    private sessionId;
    private timeoutMs;
    constructor(cliPath: string, sessionId: string, timeoutMs: number);
    verifyCapture(): Promise<CliCaptureVerificationResult>;
    private invoke;
    private invokeExport;
    private identifyFailingBoundary;
    private selectReliableTransport;
    private generateEvidence;
}
//# sourceMappingURL=cli-capture-verification.d.ts.map