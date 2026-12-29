import type { Config, JlcProfile } from './types';
/** Source: https://jlcpcb.com/blog/character-design-specifications */
export declare const JLCPCB_SPEC_URL = "https://jlcpcb.com/blog/character-design-specifications";
export interface JlcThresholds {
    label: string;
    /** Hard minimum cap height, mm. */
    minHeight: number;
    /** Hard minimum stroke width, mm. */
    minStroke: number;
    /** Recommended cap height, mm. */
    recHeight: number;
    /** Recommended stroke width, mm. */
    recStroke: number;
    /** Hard minimum gap between characters/ink features, mm. */
    minGap: number;
    /** Recommended gap between characters/ink features, mm. */
    recGap: number;
    /** Recommended bitmap resolution for traced exports, DPI. */
    recDpi: number;
}
export declare const JLC_THRESHOLDS: Record<JlcProfile, JlcThresholds>;
export type SpecStatus = 'pass' | 'warn' | 'fail' | 'note' | 'na';
export interface SpecFinding {
    id: string;
    title: string;
    status: SpecStatus;
    /** Measured value, already formatted (e.g. "0.17 mm"). */
    valueText?: string;
    /** The limit this check compares against (e.g. "> = 0.15 mm"). */
    limitText?: string;
    detail: string;
    fix?: string;
}
export interface SpecLabelGeometry {
    id: string;
    text: string;
    /** Cap-height setting, mm. */
    heightMm: number;
    /** Requested minimum stroke, mm. */
    targetStrokeMm: number;
    /** Measured effective glyph stroke, mm (null when unmeasurable). */
    strokeMm: number | null;
    /** True when the glyphs are solid ink (no box or plate behind them). */
    solid: boolean;
    inkWidthMm: number;
    inkHeightMm: number;
    /** Distance from glyph ink to the nearest knockout ink boundary, mm. */
    wallMm: number | null;
    /** Narrowest gap between characters inside the label, mm. */
    letterGapMm: number | null;
    /** Gap from this label to the next enabled label, mm. */
    gapToNextMm: number | null;
}
export interface SpecGeometry {
    labels: SpecLabelGeometry[];
    /** Plate edge to nearest glyph ink, mm (null without a plate). */
    plateClearanceMm: number | null;
    /** True when a fixed-size plate canvas would cut off labels. */
    plateClipped: boolean;
    plateShown: boolean;
}
export interface JlcReport {
    profile: JlcProfile;
    thresholds: JlcThresholds;
    status: 'pass' | 'warn' | 'fail';
    findings: SpecFinding[];
    errorCount: number;
    warningCount: number;
    passCount: number;
    summary: string;
    minHeightMm: number;
    minGapMm: number | null;
    minStrokeMm: number | null;
}
export declare function formatMm(value: number): string;
/** Check a measured design against the selected JLCPCB process. Pure, no canvas/DOM access. */
export declare function evaluateJlcpcb(geometry: SpecGeometry, profile: JlcProfile, dpi: number): JlcReport;
/** Clamp the design to JLCPCB's recommended values without shrinking anything larger already present. */
export declare function applyJlcpcbRecommendations(config: Config, profile: JlcProfile): Config;
//# sourceMappingURL=jlcpcb.d.ts.map