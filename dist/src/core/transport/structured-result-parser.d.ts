import { StructuredResult } from './transport-manager';
export declare class StructuredResultParser {
    private chunkSize;
    constructor(chunkSize?: number);
    parse(result: StructuredResult): Promise<StructuredResult>;
    private parseBinary;
    private parseBase64;
    private parsePNG;
    private parseSVG;
    private parseGerber;
    private parseLargeResponse;
    private chunkBytes;
}
//# sourceMappingURL=structured-result-parser.d.ts.map