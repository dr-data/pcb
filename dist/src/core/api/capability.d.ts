export declare enum ApiCapability {
    DocumentInspection = "DOCUMENT_INSPECTION",
    LayerDiscovery = "LAYER_DISCOVERY",
    GeometryExtraction = "GEOMETRY_EXTRACTION",
    PrimitiveCreation = "PRIMITIVE_CREATION",
    PrimitiveModification = "PRIMITIVE_MODIFICATION",
    PrimitiveDeletion = "PRIMITIVE_DELETION",
    DocumentSaving = "DOCUMENT_SAVING",
    DocumentReopening = "DOCUMENT_REOPENING",
    Autorouting = "AUTOROUTING",
    RoutingStatusMonitoring = "ROUTING_STATUS_MONITORING",
    DRC = "DRC",
    ImageExport = "IMAGE_EXPORT",
    BinaryDataExtraction = "BINARY_DATA_EXTRACTION",
    GerberExport = "GERBER_EXPORT",
    DrillFileExport = "DRILL_FILE_EXPORT"
}
export interface CapabilityDiscoveryResult {
    capability: ApiCapability;
    available: boolean;
    apiMethod: string | null;
    error?: {
        code: string;
        message: string;
        suggestedAction: string;
    };
}
export declare class CapabilityRegistry {
    private version;
    private discoveredCapabilities;
    constructor(version: string);
    discover(capability: ApiCapability): Promise<CapabilityDiscoveryResult>;
    private getApiMethodForCapability;
    isAvailable(capability: ApiCapability): boolean;
    getAllCapabilities(): CapabilityDiscoveryResult[];
}
export declare function buildCapabilityRegistryFromDiscovery(version: string, cliAdapter: any): CapabilityRegistry;
//# sourceMappingURL=capability.d.ts.map