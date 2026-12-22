// API errors diagnostics for PCB
// Structured error reporting for API failures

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

// Generate structured API error report
export function generateAPIErrorReport(error: APIError): string {
  return JSON.stringify(error, null, 2);
}

// Detect undefined responses
export function detectUndefinedResponse(response: any): APIError {
  return {
    code: 'UNDEFINED_RESPONSE',
    operation: 'read',
    apiMethod: 'pcb_Primitive.getPrimitiveBoardLine',
    primitiveId: 'unknown',
    layerId: 11,
    inputParams: {},
    runtimeResponse: { value: response },
    rootCause: 'API returned undefined',
    suggestedAction: 'Check API contract and ensure response is defined',
  };
}

// Detect missing data
export function detectMissingData(data: any): APIError {
  return {
    code: 'MISSING_DATA',
    operation: 'read',
    apiMethod: 'pcb_Net.getNetlist',
    primitiveId: 'unknown',
    layerId: 11,
    inputParams: {},
    runtimeResponse: { value: data },
    rootCause: 'API returned missing data',
    suggestedAction: 'Check API contract and ensure data is complete',
  };
}

// Detect failed persistence
export function detectFailedPersistence(persistence: boolean): APIError {
  return {
    code: 'FAILED_PERSISTENCE',
    operation: 'write',
    apiMethod: 'pcb_PrimitivePolyline.create',
    primitiveId: 'unknown',
    layerId: 11,
    inputParams: {},
    runtimeResponse: { persistence },
    rootCause: 'Geometry did not persist',
    suggestedAction: 'Verify geometry persistence through API readback',
  };
}