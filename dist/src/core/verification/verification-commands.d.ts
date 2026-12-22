type VerificationCommandType = 'fast' | 'transport' | 'integration' | 'e2e' | 'full' | 'benchmark';
export declare class VerificationCommandService {
    private cliPath;
    private commandType;
    constructor(cliPath: string, commandType: VerificationCommandType);
    runFastVerification(): Promise<boolean>;
    runTransportVerification(): Promise<boolean>;
    runIntegrationVerification(): Promise<boolean>;
    runE2EVerification(): Promise<boolean>;
    runFullVerification(): Promise<boolean>;
    runBenchmark(): Promise<boolean>;
}
export declare class VerificationCommandChecklist {
    private verificationCommand;
    constructor(cliPath: string, commandType: VerificationCommandType);
    checkVerificationCommandCompletion(): Promise<boolean>;
    runAllVerificationCommands(): Promise<boolean>;
}
export {};
//# sourceMappingURL=verification-commands.d.ts.map