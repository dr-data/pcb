import type { Config, LabelConfig, TextStyle } from './types';
import { SpecGeometry } from './jlcpcb';
/** Interface for measuring real font rendering metrics that cannot be derived from config alone */
export interface TextMeasurementProvider {
    getCapHeightRatio(family: string, weight: number): number;
    measureTextRendering(args: {
        text: string;
        family: string;
        weight: number;
        fontPx: number;
        pxPerMm: number;
        hscale: number;
        letterSpacingPx: number;
        targetStrokeMm: number;
    }): RenderMetricsResult | null;
    measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null;
}
/** Result of measuring a label's rendering including stroke boost correction passes */
export interface RenderMetricsResult {
    /** Extra outward mm applied to reach requested target when natural stem thinner than asked. Zero if already at least as wide */
    boostMm: number;
    /** Measured effective stroke width in mm or null unmeasurable */
    strokeMm: number | null;
    /** Narrowest ink gap between characters in mm or null single-char/no internal gap applicable */
    letterGapMm: number | null;
}
/** Ink extents relative to text origin (px) from measureTextInk graphics-based measurement */
export interface InkExtents {
    xMin: number;
    xMax: number;
    ascent: number;
    descent: number;
}
/** Browser-only measurement provider using document.createElement('canvas') + getContext('2d') for real font rendering metrics */
export declare class CanvasMeasurementProvider implements TextMeasurementProvider {
    private scratchCtx?;
    private capRatioCache;
    private metricsCache;
    getCapHeightRatio(family: string, weight: number): number;
    measureTextRendering(args: {
        text: string;
        family: string;
        weight: number;
        fontPx: number;
        pxPerMm: number;
        hscale: number;
        letterSpacingPx: number;
        targetStrokeMm: number;
    }): RenderMetricsResult | null;
    measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null;
    private drawTextMask;
    private fontPxFromFontSpec;
}
/** Node/jest mock provider for unmeasurable geometry preserving pure function boundaries during test runs without DOM/canvas access */
export declare class MockMeasurementProvider implements TextMeasurementProvider {
    getCapHeightRatio(family: string, weight: number): number;
    measureTextRendering(args: {
        text: string;
        family: string;
        weight: number;
        fontPx: number;
        pxPerMm: number;
        hscale: number;
        letterSpacingPx: number;
        targetStrokeMm: number;
    }): RenderMetricsResult | null;
    measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null;
}
/** Select measurement provider by config/env flag browser canvas vs Node/jest mock preserving pure geometry boundaries without DOM access during test runs */
export declare function selectMeasurementProvider(config: Config): TextMeasurementProvider;
/** Merge config.text with label's style override, preserving per-label overrides when changing a global text setting */
export declare function resolveTextStyle(label: LabelConfig, config: Config): TextStyle;
/** Measure geometry JLCPCB rule engine needs at fixed measurement DPI independent of export resolution */
export declare function measureSpecGeometry(config: Config, dpi: number): SpecGeometry;
//# sourceMappingURL=measurement.d.ts.map