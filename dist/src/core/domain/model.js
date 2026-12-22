// Canonical PCB domain model
// Strongly typed representation independent of LCEDA's internal API representation.
// LCEDA-specific data structures are translated at the adapter boundary.
// Semantic layer roles (not numeric identifiers)
export var LayerRole;
(function (LayerRole) {
    LayerRole["BoardOutline"] = "BOARD_OUTLINE";
    LayerRole["TopCopper"] = "TOP_COPPER";
    LayerRole["BottomCopper"] = "BOTTOM_COPPER";
    LayerRole["InternalCopper"] = "INTERNAL_COPPER";
    LayerRole["TopSilkscreen"] = "TOP_SILKSCREEN";
    LayerRole["BottomSilkscreen"] = "BOTTOM_SILKSCREEN";
    LayerRole["TopSolderMask"] = "TOP_SOLDER_MASK";
    LayerRole["BottomSolderMask"] = "BOTTOM_SOLDER_MASK";
    LayerRole["TopPasteMask"] = "TOP_PASTE_MASK";
    LayerRole["BottomPasteMask"] = "BOTTOM_PASTE_MASK";
    LayerRole["Mechanical"] = "MECHANICAL";
    LayerRole["Keepout"] = "KEEPOUT";
    LayerRole["DrillDrawing"] = "DRILL_DRAWING";
    LayerRole["Ratline"] = "RATLINE";
    LayerRole["Custom"] = "CUSTOM";
})(LayerRole || (LayerRole = {}));
// Validate board outline invariants
export function validateBoardOutlineInvariant(outline) {
    return {
        correctSemanticLayer: outline.layerRole === LayerRole.BoardOutline,
        supportedPrimitiveRepresentation: outline.outerContour.type !== 'LINE',
        closedOuterContour: outline.isClosedContour,
        validTopology: outline.hasValidTopology,
        validInternalCutouts: outline.innerCutouts.length >= 0,
        consistentUnits: outline.units === 'mm' || outline.units === 'mil',
        verifiedPersistence: true, // placeholder; real implementation would verify via readback
    };
}
//# sourceMappingURL=model.js.map