import { LayerRole } from '../domain/model';
import { LayerStackup } from '../domain/model';
export interface LayerResolutionResult {
    role: LayerRole;
    runtimeId: number;
    runtimeName: string;
    runtimeType: string;
    status: number;
    resolved: boolean;
    error?: {
        code: string;
        message: string;
    };
}
export interface LayerRegistryError {
    code: string;
    role: LayerRole;
    message: string;
    suggestedAction: string;
}
export declare class LayerRegistry {
    private stackup;
    private version;
    constructor(stackup: LayerStackup[], version: string);
    resolve(role: LayerRole): LayerResolutionResult;
    resolveAll(): LayerResolutionResult[];
    checkAmbiguous(): LayerRegistryError[];
    checkMissing(requiredRoles: LayerRole[]): LayerRegistryError[];
}
export declare function buildLayerRegistryFromDiscovery(layers: Array<{
    id: number;
    name: string;
    type: string;
    status: number;
}>, version: string): LayerRegistry;
//# sourceMappingURL=registry.d.ts.map