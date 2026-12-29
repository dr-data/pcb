import { StructuredResult } from './transport-manager';
export declare class NativeProcessTransport {
    private cliPath;
    private timeoutMs;
    constructor(cliPath: string, timeoutMs?: number);
    execute(command: string, args: string[]): Promise<StructuredResult>;
    private parseResult;
    private classifyError;
}
//# sourceMappingURL=native-process-transport.d.ts.map