export interface CliQueryResult {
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
export declare function routingStatusQuery(cliPath: string, jobId: string): Promise<boolean>;
export declare function drcQuery(cliPath: string): Promise<boolean>;
export declare function exportManufacturingQuery(cliPath: string): Promise<boolean>;
//# sourceMappingURL=cli-queries.d.ts.map