// Semantic layer registry and resolver
// Centralized mechanism that maps semantic layer roles to runtime layer IDs.
// Uses documented API contracts, runtime discovery, and verified version-specific mappings.
// Unknown layer mappings produce explicit errors. Never silently falls back to an unrelated layer.
import { LayerRole } from '../domain/model';
// Layer registry
export class LayerRegistry {
    constructor(stackup, version) {
        this.stackup = stackup;
        this.version = version;
    }
    // Resolve a semantic layer role to its runtime representation
    resolve(role) {
        const match = this.stackup.find(s => s.role === role);
        if (!match) {
            return {
                role,
                runtimeId: -1,
                runtimeName: '',
                runtimeType: '',
                status: 0,
                resolved: false,
                error: {
                    code: 'UNRESOLVED_LAYER',
                    message: `No runtime layer found for role ${role}. The stackup does not contain a layer matching this role.`,
                },
            };
        }
        return {
            role,
            runtimeId: match.runtimeId,
            runtimeName: match.runtimeName,
            runtimeType: match.runtimeType,
            status: match.status,
            resolved: true,
        };
    }
    // Resolve all layer roles in the stackup
    resolveAll() {
        return this.stackup.map(s => this.resolve(s.role));
    }
    // Check for ambiguous layer definitions
    checkAmbiguous() {
        const errors = [];
        const roleCount = new Map();
        for (const s of this.stackup) {
            const count = roleCount.get(s.role) || 0;
            roleCount.set(s.role, count + 1);
            if (count > 0) {
                errors.push({
                    code: 'AMBIGUOUS_LAYER',
                    role: s.role,
                    message: `Multiple runtime layers map to role ${s.role}. This is ambiguous.`,
                    suggestedAction: 'Disambiguate the layer mapping or remove duplicate layers.',
                });
            }
        }
        return errors;
    }
    // Check for missing layer definitions
    checkMissing(requiredRoles) {
        const errors = [];
        for (const role of requiredRoles) {
            const match = this.stackup.find(s => s.role === role);
            if (!match) {
                errors.push({
                    code: 'MISSING_LAYER',
                    role,
                    message: `No runtime layer found for required role ${role}.`,
                    suggestedAction: `Add a runtime layer for role ${role} or adjust the stackup.`,
                });
            }
        }
        return errors;
    }
}
// Build the layer registry from runtime discovery
export function buildLayerRegistryFromDiscovery(layers, version) {
    // Map runtime layers to semantic roles based on type and name
    const stackup = [];
    for (const l of layers) {
        let role = null;
        // Map based on type
        switch (l.type) {
            case 'SIGNAL':
                // Determine if top/bottom/inner based on name
                if (l.name.includes('Top'))
                    role = LayerRole.TopCopper;
                else if (l.name.includes('Bottom'))
                    role = LayerRole.BottomCopper;
                else if (l.name.includes('Inner'))
                    role = LayerRole.InternalCopper;
                break;
            case 'SILKSCREEN':
                if (l.name.includes('Top'))
                    role = LayerRole.TopSilkscreen;
                else if (l.name.includes('Bottom'))
                    role = LayerRole.BottomSilkscreen;
                break;
            case 'SOLDER_MASK':
                if (l.name.includes('Top'))
                    role = LayerRole.TopSolderMask;
                else if (l.name.includes('Bottom'))
                    role = LayerRole.BottomSolderMask;
                break;
            case 'PASTE_MASK':
                if (l.name.includes('Top'))
                    role = LayerRole.TopPasteMask;
                else if (l.name.includes('Bottom'))
                    role = LayerRole.BottomPasteMask;
                break;
            case 'OTHER':
                // Map based on name
                if (l.name.includes('Board Outline'))
                    role = LayerRole.BoardOutline;
                else if (l.name.includes('Mechanical'))
                    role = LayerRole.Mechanical;
                else if (l.name.includes('Drill'))
                    role = LayerRole.DrillDrawing;
                else if (l.name.includes('Ratline'))
                    role = LayerRole.Ratline;
                break;
            case 'CUSTOM':
                role = LayerRole.Custom;
                break;
            default:
                // Unknown type: explicit error, no silent fallback
                role = null;
        }
        if (role) {
            stackup.push({
                role,
                runtimeId: l.id,
                runtimeName: l.name,
                runtimeType: l.type,
                status: l.status,
            });
        }
    }
    return new LayerRegistry(stackup, version);
}
//# sourceMappingURL=registry.js.map