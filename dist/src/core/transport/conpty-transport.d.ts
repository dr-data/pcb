import { StructuredResult } from './transport-manager';
export declare class ConPTYTransport {
    private cliPath;
    private timeoutMs;
    constructor(cliPath: string, timeoutMs?: number);
    execute(command: string, args: string[]): Promise<StructuredResult>;
    private parseResult;
    private classifyError;
}
//# sourceMappingURL=conpty-transport.d.ts.map