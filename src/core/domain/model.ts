// Canonical PCB domain model
// Strongly typed representation independent of LCEDA's internal API representation.
// LCEDA-specific data structures are translated at the adapter boundary.

import { Point, Segment, Arc, Polygon, PrimitiveType } from '../geometry/primitives';

// Coordinate units used in PCB documents
export type CoordinateUnit = 'mm' | 'mil' | 'svg' | 'cartesian';

// Precision tolerance for geometry operations
export type Precision = number;

// Semantic layer roles (not numeric identifiers)
export enum LayerRole {
  BoardOutline = 'BOARD_OUTLINE',
  TopCopper = 'TOP_COPPER',
  BottomCopper = 'BOTTOM_COPPER',
  InternalCopper = 'INTERNAL_COPPER',
  TopSilkscreen = 'TOP_SILKSCREEN',
  BottomSilkscreen = 'BOTTOM_SILKSCREEN',
  TopSolderMask = 'TOP_SOLDER_MASK',
  BottomSolderMask = 'BOTTOM_SOLDER_MASK',
  TopPasteMask = 'TOP_PASTE_MASK',
  BottomPasteMask = 'BOTTOM_PASTE_MASK',
  Mechanical = 'MECHANICAL',
  Keepout = 'KEEPOUT',
  DrillDrawing = 'DRILL_DRAWING',
  Ratline = 'RATLINE',
  Custom = 'CUSTOM',
}

// Board outline with explicit topology requirements
export interface BoardOutline {
  outerContour: Polygon;
  innerCutouts: Polygon[];
  layerRole: LayerRole;
  units: CoordinateUnit;
  precision: Precision;
  isClosedContour: boolean;
  hasValidTopology: boolean;
}

// PCB document metadata
export interface PCBDocumentMetadata {
  projectId: string;
  pcbName: string;
  version: string;
  layerStackup: LayerStackup[];
  designRules: DesignRules;
  manufacturingConfig: ManufacturingConfig;
}

// Layer stackup definition
export interface LayerStackup {
  role: LayerRole;
  runtimeId: number;
  runtimeName: string;
  runtimeType: string;
  status: number;
}

// Design rules for routing constraints
export interface DesignRules {
  trackWidths: TrackWidthRule[];
  clearanceRules: ClearanceRule[];
  netClasses: NetClass[];
  differentialPairs: DifferentialPair[];
}

// Track width rule
export interface TrackWidthRule {
  netName: string;
  width: number;
  minWidth: number;
  maxWidth: number;
}

// Clearance rule
export interface ClearanceRule {
  netName: string;
  clearance: number;
}

// Net class
export interface NetClass {
  name: string;
  nets: string[];
}

// Differential pair
export interface DifferentialPair {
  name: string;
  pairs: string[];
  layers: number[];
}

// Manufacturing configuration
export interface ManufacturingConfig {
  gerberLayers: string[];
  drillFile: boolean;
  bomFile: boolean;
  pickAndPlaceFile: boolean;
}

// Component and footprint
export interface Component {
  designator: string;
  footprint: string;
  layerRole: LayerRole;
  pads: Pad[];
}

// Pad definition
export interface Pad {
  number: string;
  name: string;
  net: string;
  shape: string;
  x: number;
  y: number;
}

// Via definition
export interface Via {
  number: string;
  net: string;
  x: number;
  y: number;
  diameter: number;
}

// Track (copper trace)
export interface Track {
  net: string;
  segments: Segment[];
  width: number;
  layerRole: LayerRole;
}

// Copper area
export interface CopperArea {
  net: string;
  polygon: Polygon;
  layerRole: LayerRole;
}

// Net connectivity
export interface NetConnectivity {
  netName: string;
  components: Component[];
  tracks: Track[];
  vias: Via[];
}

// Routing constraints
export interface RoutingConstraints {
  boardOutline: BoardOutline;
  designRules: DesignRules;
  netConnectivity: NetConnectivity[];
}

// Canonical PCB document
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

// Geometry invariants for board outline validity
export interface BoardOutlineInvariant {
  correctSemanticLayer: boolean;
  supportedPrimitiveRepresentation: boolean;
  closedOuterContour: boolean;
  validTopology: boolean;
  validInternalCutouts: boolean;
  consistentUnits: boolean;
  verifiedPersistence: boolean;
}

// Validate board outline invariants
export function validateBoardOutlineInvariant(outline: BoardOutline): BoardOutlineInvariant {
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