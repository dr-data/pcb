// Capability-driven API integration
// Runtime discovery of which LCEDA operations are available.
// Unsupported operations fail explicitly with actionable diagnostics.
// Do not fabricate unsupported API methods.
// API capability enum
export var ApiCapability;
(function (ApiCapability) {
    ApiCapability["DocumentInspection"] = "DOCUMENT_INSPECTION";
    ApiCapability["LayerDiscovery"] = "LAYER_DISCOVERY";
    ApiCapability["GeometryExtraction"] = "GEOMETRY_EXTRACTION";
    ApiCapability["PrimitiveCreation"] = "PRIMITIVE_CREATION";
    ApiCapability["PrimitiveModification"] = "PRIMITIVE_MODIFICATION";
    ApiCapability["PrimitiveDeletion"] = "PRIMITIVE_DELETION";
    ApiCapability["DocumentSaving"] = "DOCUMENT_SAVING";
    ApiCapability["DocumentReopening"] = "DOCUMENT_REOPENING";
    ApiCapability["Autorouting"] = "AUTOROUTING";
    ApiCapability["RoutingStatusMonitoring"] = "ROUTING_STATUS_MONITORING";
    ApiCapability["DRC"] = "DRC";
    ApiCapability["ImageExport"] = "IMAGE_EXPORT";
    ApiCapability["BinaryDataExtraction"] = "BINARY_DATA_EXTRACTION";
    ApiCapability["GerberExport"] = "GERBER_EXPORT";
    ApiCapability["DrillFileExport"] = "DRILL_FILE_EXPORT";
})(ApiCapability || (ApiCapability = {}));
// Capability registry
export class CapabilityRegistry {
    constructor(version) {
        this.version = version;
        this.discoveredCapabilities = new Map();
    }
    // Discover a capability via runtime API query
    async discover(capability) {
        // Query the API reference via the doc command family
        // This is a placeholder; real implementation would query the API reference
        // For now, we'll use verified compatibility mappings
        const apiMethod = this.getApiMethodForCapability(capability);
        if (apiMethod) {
            this.discoveredCapabilities.set(capability, {
                capability,
                available: true,
                apiMethod,
            });
            return {
                capability,
                available: true,
                apiMethod,
            };
        }
        // Unsupported: explicit failure with actionable diagnostics
        this.discoveredCapabilities.set(capability, {
            capability,
            available: false,
            apiMethod: null,
            error: {
                code: 'UNSUPPORTED_OPERATION',
                message: `The API method for capability ${capability} is not available in version ${this.version}.`,
                suggestedAction: `Check the API reference for version ${this.version} or upgrade the client version.`,
            },
        });
        return {
            capability,
            available: false,
            apiMethod: null,
            error: {
                code: 'UNSUPPORTED_OPERATION',
                message: `The API method for capability ${capability} is not available in version ${this.version}.`,
                suggestedAction: `Check the API reference for version ${this.version} or upgrade the client version.`,
            },
        };
    }
    // Get the API method for a capability based on verified compatibility mappings
    getApiMethodForCapability(capability) {
        switch (capability) {
            case ApiCapability.DocumentInspection:
                return 'eda.dmt_Project.getCurrentProjectInfo';
            case ApiCapability.LayerDiscovery:
                return 'eda.pcb_Layer.getAllLayers';
            case ApiCapability.GeometryExtraction:
                return 'eda.pcb_PrimitivePolyline.getAll';
            case ApiCapability.PrimitiveCreation:
                return 'eda.pcb_PrimitivePolyline.create';
            case ApiCapability.PrimitiveModification:
                return 'eda.pcb_PrimitivePolyline.modify';
            case ApiCapability.PrimitiveDeletion:
                return 'eda.pcb_PrimitivePolyline.delete';
            case ApiCapability.DocumentSaving:
                return 'eda.pcb_Document.save';
            case ApiCapability.DocumentReopening:
                return 'eda.dmt_EditorControl.openDocument';
            case ApiCapability.Autorouting:
                return 'eda.pcb_Document.startAutoRouting';
            case ApiCapability.RoutingStatusMonitoring:
                return 'eda.pcb_Document.getAutoJobStatus';
            case ApiCapability.DRC:
                return 'eda.pcb_Drc.check';
            case ApiCapability.ImageExport:
                return 'eda.dmt_EditorControl.getCurrentRenderedAreaImage';
            case ApiCapability.BinaryDataExtraction:
                return 'blob.arrayBuffer';
            case ApiCapability.GerberExport:
                return 'eda.pcb_ManufactureData.getGerberFile';
            case ApiCapability.DrillFileExport:
                return 'eda.pcb_ManufactureData.getDrillFile';
            default:
                return null;
        }
    }
    // Check if a capability is available
    isAvailable(capability) {
        const result = this.discoveredCapabilities.get(capability);
        return result?.available ?? false;
    }
    // Get all discovered capabilities
    getAllCapabilities() {
        return Array.from(this.discoveredCapabilities.values());
    }
}
// Build the capability registry from runtime discovery
export function buildCapabilityRegistryFromDiscovery(version, cliAdapter // LcedaCliAdapter
) {
    // Query the API reference via the doc command family
    // This is a placeholder; real implementation would query the API reference
    return new CapabilityRegistry(version);
}
//# sourceMappingURL=capability.js.map