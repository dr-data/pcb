import { StructuredResult } from './transport-manager';
export declare class CmdTransport {
    private cliPath;
    private timeoutMs;
    constructor(cliPath: string, timeoutMs?: number);
    execute(command: string, args: string[]): Promise<StructuredResult>;
    private parseResult;
    private classifyError;
}
//# sourceMappingURL=cmd-transport.d.ts.map