import { FileExtractionService, UnifiedBinaryTransport } from '../transport/binary-transport';
export interface ManufacturingArtifact {
    type: 'gerber' | 'bom' | 'pick-and-place' | 'image' | 'pdf' | 'archive';
    path: string;
    byteLength: number;
    sha256: string;
    validationStatus: 'valid' | 'invalid' | 'unknown';
    format: string;
    mimeType: string;
}
export interface ManufacturingManifest {
    documentId: string;
    routingVerified: boolean;
    drcVerified: boolean;
    artifacts: ManufacturingArtifact[];
    manufacturingReady: boolean;
}
export declare class ManufacturingExportService {
    private fileExtractionService;
    private binaryTransport;
    constructor(fileExtractionService: FileExtractionService, binaryTransport: UnifiedBinaryTransport);
    exportGerber(documentId: string, outputPath: string): Promise<ManufacturingArtifact>;
    exportBom(documentId: string, outputPath: string): Promise<ManufacturingArtifact>;
    exportPickAndPlace(documentId: string, outputPath: string): Promise<ManufacturingArtifact>;
    private extractManufacturingData;
    private validateGerber;
    private validateBom;
    private validatePickAndPlace;
    generateManifest(documentId: string, artifacts: ManufacturingArtifact[]): Promise<ManufacturingManifest>;
    private verifyRouting;
    private verifyDrc;
}
//# sourceMappingURL=manufacturing-export.d.ts.map