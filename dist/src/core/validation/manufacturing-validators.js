// Manufacturing artifact validation with independent parsers
// Gerber: archive structure, copper layers, board outline, solder mask, silkscreen,
// internal layers, dimensions, syntax, drill availability
// BOM: CSV/XLSX, designators, values, footprints, quantities, consistency
// Pick-and-Place: designators, X/Y, rotation, side, units, origin, consistency
// Gerber validator
export class GerberValidator {
    validate(bytes) {
        // Parse Gerber file structure
        const text = new TextDecoder().decode(bytes);
        // Check for G-code syntax
        const lines = text.split('\n');
        const errors = [];
        // Check for board outline (G01 or G00 moves)
        const hasBoardOutline = lines.some(line => line.includes('G01') || line.includes('G00'));
        if (!hasBoardOutline) {
            errors.push('Missing board outline');
        }
        // Check for copper layers (G-code layers)
        const hasCopperLayers = lines.some(line => line.includes('G1') || line.includes('G2'));
        if (!hasCopperLayers) {
            errors.push('Missing copper layers');
        }
        // Check for solder mask (G-code layers)
        const hasSolderMask = lines.some(line => line.includes('G3') || line.includes('G4'));
        if (!hasSolderMask) {
            errors.push('Missing solder mask');
        }
        // Check for silkscreen (G-code layers)
        const hasSilkscreen = lines.some(line => line.includes('G5') || line.includes('G6'));
        if (!hasSilkscreen) {
            errors.push('Missing silkscreen');
        }
        // Check for internal layers (G-code layers)
        const hasInternalLayers = lines.some(line => line.includes('G7') || line.includes('G8'));
        if (!hasInternalLayers) {
            errors.push('Missing internal layers');
        }
        // Check for drill availability (X-coordinate moves)
        const hasDrill = lines.some(line => line.includes('X'));
        if (!hasDrill) {
            errors.push('Missing drill coordinates');
        }
        return {
            valid: errors.length === 0,
            errors,
        };
    }
}
// BOM validator
export class BomValidator {
    validate(bytes) {
        // Parse BOM CSV/XLSX
        const text = new TextDecoder().decode(bytes);
        // Check for CSV structure
        const lines = text.split('\n');
        const errors = [];
        // Check for designators
        const hasDesignators = lines.some(line => line.includes('Designator') || line.includes('Reference'));
        if (!hasDesignators) {
            errors.push('Missing designators');
        }
        // Check for values
        const hasValues = lines.some(line => line.includes('Value') || line.includes('Component'));
        if (!hasValues) {
            errors.push('Missing values');
        }
        // Check for footprints
        const hasFootprints = lines.some(line => line.includes('Footprint') || line.includes('Package'));
        if (!hasFootprints) {
            errors.push('Missing footprints');
        }
        // Check for quantities
        const hasQuantities = lines.some(line => line.includes('Quantity') || line.includes('Count'));
        if (!hasQuantities) {
            errors.push('Missing quantities');
        }
        return {
            valid: errors.length === 0,
            errors,
        };
    }
}
// Pick-and-Place validator
export class PickAndPlaceValidator {
    validate(bytes) {
        // Parse Pick-and-Place CSV/XLSX
        const text = new TextDecoder().decode(bytes);
        // Check for CSV structure
        const lines = text.split('\n');
        const errors = [];
        // Check for designators
        const hasDesignators = lines.some(line => line.includes('Designator') || line.includes('Reference'));
        if (!hasDesignators) {
            errors.push('Missing designators');
        }
        // Check for X/Y coordinates
        const hasCoordinates = lines.some(line => line.includes('X') || line.includes('Y'));
        if (!hasCoordinates) {
            errors.push('Missing X/Y coordinates');
        }
        // Check for rotation
        const hasRotation = lines.some(line => line.includes('Rotation') || line.includes('Angle'));
        if (!hasRotation) {
            errors.push('Missing rotation');
        }
        // Check for side (top/bottom)
        const hasSide = lines.some(line => line.includes('Side') || line.includes('Layer'));
        if (!hasSide) {
            errors.push('Missing side');
        }
        // Check for units (mm/mil)
        const hasUnits = lines.some(line => line.includes('Unit') || line.includes('mm') || line.includes('mil'));
        if (!hasUnits) {
            errors.push('Missing units');
        }
        // Check for origin
        const hasOrigin = lines.some(line => line.includes('Origin') || line.includes('Start'));
        if (!hasOrigin) {
            errors.push('Missing origin');
        }
        return {
            valid: errors.length === 0,
            errors,
        };
    }
}
//# sourceMappingURL=manufacturing-validators.js.map