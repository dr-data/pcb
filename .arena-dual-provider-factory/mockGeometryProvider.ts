// Node/jest mock geometry provider for unmeasurable glyph rasterization metrics preserving pure function boundaries during test runs without DOM/canvas access.

import { CAP_HEIGHT_RATIO } from '../src/core/silkscreen/layout';
import type { FontMetricsProvider, RenderMetricsResult, InkExtents } from './types';

/** Mock implementation of the FontMetricsProvider interface returning null stroke/gap when unmeasurable via config-derived geometry estimation only */
export class MockGeometryProvider implements FontMetricsProvider {
  getCapHeightRatio(family: string, weight: number): number { return CAP_HEIGHT_RATIO; } // classic 0.72 fallback constant

  measureTextRendering(args: { text: string; family: string; weight: number; fontPx: number; pxPerMm: number; hscale: number; letterSpacingPx: number; targetStrokeMm: number }): RenderMetricsResult | null { return null; } // unmeasurable via config-derived values without DOM access

  measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null { return null; } // DOM absent Node environment returns unmeasurable fallback
}