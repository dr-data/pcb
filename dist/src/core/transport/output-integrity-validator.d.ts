import { StructuredResult } from './transport-manager';
export declare class OutputIntegrityValidator {
    private chunkSize;
    constructor(chunkSize?: number);
    validate(result: StructuredResult): Promise<StructuredResult>;
    private validateJSON;
    private validateBinary;
    private validateBase64;
    private validatePNG;
    private validateSVG;
    private validateGerber;
    private detectTruncation;
    private validateExitCode;
    private classifyErrors;
    private computeChecksum;
}
//# sourceMappingURL=output-integrity-validator.d.ts.map