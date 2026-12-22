interface ArtifactMetadata {
    path: string;
    mimeType: string;
    bytes: number;
    sha256: string;
    status: 'success' | 'failure' | 'partial';
}
interface ExecutionMetadata {
    durationMs: number;
    exitCode: number;
    transport: string;
    status: 'success' | 'failure' | 'partial';
}
interface StructuredResultWithArtifact {
    status: string;
    artifact: ArtifactMetadata;
    execution: ExecutionMetadata;
}
export declare class ArtifactOutputHandler {
    private cliPath;
    private artifactPath;
    constructor(cliPath: string, artifactPath: string);
    writeLargeOutput(command: string): Promise<StructuredResultWithArtifact>;
    validateArtifactMetadata(metadata: ArtifactMetadata): Promise<boolean>;
    validateJsonSchema(output: string): Promise<boolean>;
    validateBase64RoundTrip(output: string): Promise<boolean>;
    validatePngDecoding(output: string): Promise<boolean>;
    validateSvgParsing(output: string): Promise<boolean>;
    validateGerberFileValidity(output: string): Promise<boolean>;
}
export declare class ArtifactOutputChecklist {
    private artifactOutputHandler;
    constructor(cliPath: string, artifactPath: string);
    checkArtifactOutputHandling(): Promise<boolean>;
    runAllArtifactValidation(): Promise<StructuredResultWithArtifact>;
}
export {};
//# sourceMappingURL=artifact-output-handler.d.ts.map