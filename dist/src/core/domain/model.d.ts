import { Segment, Polygon } from '../geometry/primitives';
export type CoordinateUnit = 'mm' | 'mil' | 'svg' | 'cartesian';
export type Precision = number;
export declare enum LayerRole {
    BoardOutline = "BOARD_OUTLINE",
    TopCopper = "TOP_COPPER",
    BottomCopper = "BOTTOM_COPPER",
    InternalCopper = "INTERNAL_COPPER",
    TopSilkscreen = "TOP_SILKSCREEN",
    BottomSilkscreen = "BOTTOM_SILKSCREEN",
    TopSolderMask = "TOP_SOLDER_MASK",
    BottomSolderMask = "BOTTOM_SOLDER_MASK",
    TopPasteMask = "TOP_PASTE_MASK",
    BottomPasteMask = "BOTTOM_PASTE_MASK",
    Mechanical = "MECHANICAL",
    Keepout = "KEEPOUT",
    DrillDrawing = "DRILL_DRAWING",
    Ratline = "RATLINE",
    Custom = "CUSTOM"
}
export interface BoardOutline {
    outerContour: Polygon;
    innerCutouts: Polygon[];
    layerRole: LayerRole;
    units: CoordinateUnit;
    precision: Precision;
    isClosedContour: boolean;
    hasValidTopology: boolean;
}
export interface PCBDocumentMetadata {
    projectId: string;
    pcbName: string;
    version: string;
    layerStackup: LayerStackup[];
    designRules: DesignRules;
    manufacturingConfig: ManufacturingConfig;
}
export interface LayerStackup {
    role: LayerRole;
    runtimeId: number;
    runtimeName: string;
    runtimeType: string;
    status: number;
}
export interface DesignRules {
    trackWidths: TrackWidthRule[];
    clearanceRules: ClearanceRule[];
    netClasses: NetClass[];
    differentialPairs: DifferentialPair[];
}
export interface TrackWidthRule {
    netName: string;
    width: number;
    minWidth: number;
    maxWidth: number;
}
export interface ClearanceRule {
    netName: string;
    clearance: number;
}
export interface NetClass {
    name: string;
    nets: string[];
}
export interface DifferentialPair {
    name: string;
    pairs: string[];
    layers: number[];
}
export interface ManufacturingConfig {
    gerberLayers: string[];
    drillFile: boolean;
    bomFile: boolean;
    pickAndPlaceFile: boolean;
}
export interface Component {
    designator: string;
    footprint: string;
    layerRole: LayerRole;
    pads: Pad[];
}
export interface Pad {
    number: string;
    name: string;
    net: string;
    shape: string;
    x: number;
    y: number;
}
export interface Via {
    number: string;
    net: string;
    x: number;
    y: number;
    diameter: number;
}
export interface Track {
    net: string;
    segments: Segment[];
    width: number;
    layerRole: LayerRole;
}
export interface CopperArea {
    net: string;
    polygon: Polygon;
    layerRole: LayerRole;
}
export interface NetConnectivity {
    netName: string;
    components: Component[];
    tracks: Track[];
    vias: Via[];
}
export interface RoutingConstraints {
    boardOutline: BoardOutline;
    designRules: DesignRules;
    netConnectivity: NetConnectivity[];
}
export interface CanonicalPCBDocument {
    metadata: PCBDocumentMetadata;
    boardOutline: BoardOutline;
    components: Component[];
    vias: Via[];
    tracks: Track[];
    copperAreas: CopperArea[];
    nets: NetConnectivity[];
    routingConstraints: RoutingConstraints;
}
export interface BoardOutlineInvariant {
    correctSemanticLayer: boolean;
    supportedPrimitiveRepresentation: boolean;
    closedOuterContour: boolean;
    validTopology: boolean;
    validInternalCutouts: boolean;
    consistentUnits: boolean;
    verifiedPersistence: boolean;
}
export declare function validateBoardOutlineInvariant(outline: BoardOutline): BoardOutlineInvariant;
//# sourceMappingURL=model.d.ts.map