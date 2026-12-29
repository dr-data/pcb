// Measurement abstraction interface for the silkscreen glyph rasterization pipeline.

/** Result of measuring a label's rendering, including stroke-boost correction passes. */
export interface RenderMetricsResult {
  /** Extra outward stroke (mm) added to reach the requested target; zero when the natural stem is already wide enough. */
  boostMm: number;
  /** Measured effective glyph stroke width (mm), or null when unmeasurable. */
  strokeMm: number | null;
  /** Narrowest ink gap between characters (mm), or null for single-character labels / no internal gap. */
  letterGapMm: number | null;
}

/** Actual glyph ink extents relative to a left/alphabetic text origin, in px. */
export interface InkExtents {
  /** Left edge of the ink relative to the origin (px). */
  xMin: number;
  /** Right edge of the ink relative to the origin (px). */
  xMax: number;
  /** Top vertical extent above the baseline (px), with a cap-ratio fallback. */
  ascent: number;
  /** Bottom vertical extent below the baseline (px); zero for most fonts. */
  descent: number;
}

/** Interface for measuring font rendering metrics that config values alone cannot supply. */
export interface FontMetricsProvider {
  /** Cap-height / font-size ratio measured from the real 'H' ascent at a fixed measurement scale. Falls back to the classic ratio when unmeasurable. */
  getCapHeightRatio(family: string, weight: number): number;

  /** Measure how a label actually renders, including stroke-boost correction passes. Returns null when unmeasurable. */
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

  /** Measure actual glyph ink extents relative to the text origin, on real drawn pixels rather than advance widths. */
  measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null;
}