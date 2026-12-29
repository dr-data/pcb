import { StructuredResult } from './transport-manager';
export declare class FileOutputTransport {
    private cliPath;
    private timeoutMs;
    private outputFile;
    constructor(cliPath: string, outputFile: string, timeoutMs?: number);
    execute(command: string, args: string[]): Promise<StructuredResult>;
    private readOutputFile;
    private parseResult;
    private classifyError;
}
//# sourceMappingURL=file-output-transport.d.ts.map