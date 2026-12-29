import { TransportType, TransportCapability } from './transport-manager';
export declare class TransportCapabilityDetector {
    private cliPath;
    private timeoutMs;
    constructor(cliPath: string, timeoutMs?: number);
    detect(): Promise<Map<TransportType, TransportCapability>>;
    private testNativeProcess;
    private testCmd;
    private testFileOutput;
    private testConPTY;
}
//# sourceMappingURL=transport-capability-detector.d.ts.map