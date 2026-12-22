export interface LcedaCliOptions {
    cliPath: string;
    sessionId: string;
    timeoutMs: number;
}
export interface LcedaCliResult {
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
export declare class LcedaCliAdapter {
    private cliPath;
    private sessionId;
    private timeoutMs;
    constructor(options: LcedaCliOptions);
    invoke(code: string, args?: Record<string, any>): Promise<LcedaCliResult>;
    doctor(): Promise<LcedaCliResult>;
    sessionList(): Promise<LcedaCliResult>;
}
//# sourceMappingURL=lceda-cli.d.ts.map