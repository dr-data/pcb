export interface APIError {
    code: string;
    operation: string;
    apiMethod: string;
    primitiveId: string;
    layerId: number;
    inputParams: Record<string, any>;
    runtimeResponse: Record<string, any>;
    rootCause: string | null;
    suggestedAction: string;
}
export declare function generateAPIErrorReport(error: APIError): string;
export declare function detectUndefinedResponse(response: any): APIError;
export declare function detectMissingData(data: any): APIError;
export declare function detectFailedPersistence(persistence: boolean): APIError;
//# sourceMappingURL=api-errors.d.ts.map