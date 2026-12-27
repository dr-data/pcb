// Measurement abstraction for silkscreen pipeline — canvas providers measure real font metrics via document.createElement('canvas'); mock provider keeps Node/jest pure-function boundaries without DOM/canvas access.

import type { Config, LabelConfig, TextStyle } from './types';
import { SpecGeometry, SpecLabelGeometry } from './jlcpcb';
import { analyzeInkMask, InkAnalysis } from './inkMetrics';
import { CAP_HEIGHT_RATIO, fontSizeFromHeight, horizontalScale, mmToPx, pxPerMmFromDpi, fitScaleForBox, inkOffsetInBox, uniformBoxWidth } from './layout';

/** Interface for measuring real font rendering metrics that cannot be derived from config alone */
export interface TextMeasurementProvider {
  getCapHeightRatio(family: string, weight: number): number;
  measureTextRendering(args: { text: string; family: string; weight: number; fontPx: number; pxPerMm: number; hscale: number; letterSpacingPx: number; targetStrokeMm: number }): RenderMetricsResult | null;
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
export interface InkExtents { xMin: number; xMax: number; ascent: number; descent: number }

const EMPTY_METRICS = { boostMm: 0, strokeMm: null, letterGapMm: null };

/** Per-label geometry derived from config + provider measurements for JLCPCB rule engine */
interface LabelRender {
  id: string;
  text: string;
  centerX: number;
  centerY: number;
  rotation: number;
  boxW: number;
  boxH: number;
  inkW: number;
  inkH: number;
  inkOffsetX: number;
  inkOffsetY: number;
  heightMm: number;
  targetStrokeMm: number;
  strokeMm: number | null;
  letterGapMm: number | null;
  showBox: boolean;
}

interface Bounds { minX: number; minY: number; maxX: number; maxY: number }

/** Browser-only measurement provider using document.createElement('canvas') + getContext('2d') for real font rendering metrics */
export class CanvasMeasurementProvider implements TextMeasurementProvider {
  private scratchCtx?: CanvasRenderingContext2D | null;
  private capRatioCache = new Map<string, number>();
  private metricsCache = new Map<string, RenderMetricsResult>();

  getCapHeightRatio(family: string, weight: number): number {
    const key = `${weight}\u0000${family}`;
    const cached = this.capRatioCache.get(key);
    if (cached !== undefined) return cached;

    let ratio = CAP_HEIGHT_RATIO;

    if (this.scratchCtx === undefined) {
      if (typeof document !== 'undefined') {
        const canvas = document.createElement('canvas');
        canvas.width = 4;
        canvas.height = 4;
        this.scratchCtx = canvas.getContext('2d') ?? null;
      } else {
        this.scratchCtx = null;
      }
    }

    if (this.scratchCtx) {
      this.scratchCtx.font = `${weight} 100px ${family}`;
      this.scratchCtx.letterSpacing = '0px';
      const m = this.scratchCtx.measureText('H');
      const measured = m.actualBoundingBoxAscent / 100;

      if (Number.isFinite(measured) && measured >= 0.4 && measured <= 0.95) {
        ratio = measured;
      }
    }
    this.capRatioCache.set(key, ratio);
    return ratio;
  }

  measureTextRendering(args: { text: string; family: string; weight: number; fontPx: number; pxPerMm: number; hscale: number; letterSpacingPx: number; targetStrokeMm: number }): RenderMetricsResult | null {
    const key = [args.text, args.family, String(args.weight), args.fontPx.toFixed(3), args.pxPerMm.toFixed(4), args.hscale.toFixed(4), args.letterSpacingPx.toFixed(4), Math.max(0, args.targetStrokeMm).toFixed(4)].join('\u0000');
    const cached = this.metricsCache.get(key);
    if (cached) return cached;
    if (typeof document === 'undefined') return EMPTY_METRICS;

    let boostPx = 0;

    const drawResult = this.drawTextMask(args.text, args.family, args.weight, args.fontPx, args.pxPerMm, args.hscale, args.letterSpacingPx, boostPx);
    if (!drawResult) return EMPTY_METRICS;

    let strokePx = drawResult.analysis.strokePx !== null ? drawResult.analysis.strokePx + 0.5 : null;

    for (let pass = 0; pass < 2; pass++) {
      if (strokePx === null || Math.max(0, args.targetStrokeMm) <= 0) break;

      const deficitMm = Math.max(0, args.targetStrokeMm) - strokePx / drawResult.ppm;
      if (deficitMm <= 0.002) break;

      const addPx = (deficitMm * drawResult.ppm) / Math.min(1, Math.max(0.2, args.hscale));
      if (addPx < 0.15) break;

      boostPx += addPx;

      const next = this.drawTextMask(args.text, args.family, args.weight, args.fontPx, args.pxPerMm, args.hscale, args.letterSpacingPx, boostPx);
      if (!next) break;

      strokePx = next.analysis.strokePx !== null ? next.analysis.strokePx + 0.5 : null;
    }

    const result = { 
      boostMm: boostPx / 80,
      strokeMm: strokePx !== null ? strokePx / 80 : null, 
      letterGapMm: drawResult.analysis.letterGapPx !== null ? drawResult.analysis.letterGapPx / 80 : null 
    };

    this.metricsCache.set(key, result);
    return result;
  }

  measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null {
    ctx.font = font;
    ctx.letterSpacing = `${letterSpacingPx}px`;
    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    const m = ctx.measureText(text);

    return { 
      xMin: -(m.actualBoundingBoxLeft || 0), 
      xMax: m.actualBoundingBoxRight || 0, 
      ascent: m.actualBoundingBoxAscent || CAP_HEIGHT_RATIO * this.fontPxFromFontSpec(font), 
      descent: m.actualBoundingBoxDescent || 0 
    };
  }

  private drawTextMask(text: string, family: string, weight: number, fontPx: number, pxPerMm: number, hscale: number, letterSpacingPx: number, boostPx: number): { analysis: InkAnalysis; ppm: number } | null {
    if (typeof document === 'undefined') return null;

    const MEASURE_PPM = 80;
    const baseSize = (fontPx / pxPerMm) * MEASURE_PPM;
    if (!Number.isFinite(baseSize) || baseSize <= 0) return null;

    const baseSpacing = (letterSpacingPx / pxPerMm) * MEASURE_PPM;

    const scratchCtx = this.scratchCtx ?? (() => { 
      if (typeof document !== 'undefined') {
        const c = document.createElement('canvas');
        c.width = 4;
        c.height = 4;
        return c.getContext('2d') ?? null;
      } else {
        return null;
      }
    })();
    if (!scratchCtx) return null;

    scratchCtx.font = `${weight} ${baseSize}px ${family}`;
    scratchCtx.letterSpacing = `${baseSpacing}px`;
    const m = scratchCtx.measureText(text);

    const xMin = -(m.actualBoundingBoxLeft || 0); 
    const xMax = m.actualBoundingBoxRight || 0;
    const ascent = m.actualBoundingBoxAscent || baseSize * CAP_HEIGHT_RATIO; 
    const descent = m.actualBoundingBoxDescent || 0;

    const inkW = Math.max(0, (xMax - xMin) * hscale);
    const inkH = Math.max(0, ascent + descent);
    if (inkW <= 0 || inkH <= 0) return null;

    const padAtScale = (boostPx * Math.max(1, hscale)) / 2 + 4;

    let scale = 1;
    const maxSide = 8192 - 32;
    const wEstimate = inkW + padAtScale * 2;
    const hEstimate = inkH + padAtScale * 2;

    if (wEstimate > maxSide) scale = Math.min(scale, maxSide / wEstimate);
    if (hEstimate > maxSide) scale = Math.min(scale, maxSide / hEstimate);
    scale = Math.max(0.05, scale);

    const ppm = MEASURE_PPM * scale;
    if (ppm < 20) return null;

    const size = baseSize * scale;
    const spacing = baseSpacing * scale;
    const boost = boostPx * scale;
    const pad = (boost * Math.max(1, hscale)) / 2 + 4;

    const width = Math.max(1, Math.ceil(inkW * scale + pad * 2));
    const height = Math.max(1, Math.ceil(inkH * scale + pad * 2));
    if (width * height > 40_000_000) return null;

    const canvas = document.createElement('canvas');
    canvas.width = width;
    canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });

    if (!ctx) return null;
    const font = `${weight} ${size}px ${family}`;
    ctx.font = font;
    ctx.letterSpacing = `${spacing}px`;

    ctx.textAlign = 'left';
    ctx.textBaseline = 'alphabetic';
    ctx.fillStyle = '#000';
    ctx.strokeStyle = '#000';
    ctx.lineJoin = 'round';
    ctx.lineCap = 'round';
    ctx.save();
    ctx.translate(pad - xMin * hscale * scale, pad + ascent * scale);
    ctx.scale(hscale, 1);

    ctx.font = font;
    if (boost > 0.05) { 
      ctx.lineWidth = boost;
      ctx.strokeText(text, 0, 0);
    }

    ctx.fillText(text, 0, 0);
    ctx.restore();

    const data = ctx.getImageData(0, 0, width, height).data;
    const mask = new Uint8Array(width * height);

    for (let i = 0; i < mask.length; i++) { 
      mask[i] = data[i * 4 + 3] >= 128 ? 1 : 0; 
    }

    const analysis = analyzeInkMask(mask, width, height);

    return { analysis, ppm };
  }

  private fontPxFromFontSpec(font: string): number { 
    const match = font.match(/(\d+(?:\.\d+)?)px/);
    return Number.isFinite(parseFloat(match?.[1] ?? '0')) ? parseFloat(match![1]) : CAP_HEIGHT_RATIO * 100;
  }
}

/** Node/jest mock provider for unmeasurable geometry preserving pure function boundaries during test runs without DOM/canvas access */
export class MockMeasurementProvider implements TextMeasurementProvider {
  getCapHeightRatio(family: string, weight: number): number { return CAP_HEIGHT_RATIO; }
  measureTextRendering(args: { text: string; family: string; weight: number; fontPx: number; pxPerMm: number; hscale: number; letterSpacingPx: number; targetStrokeMm: number }): RenderMetricsResult | null { return EMPTY_METRICS; }
  measureTextInk(ctx: CanvasRenderingContext2D, text: string, font: string, letterSpacingPx: number): InkExtents | null { return null; }
}

/** Select measurement provider by config/env flag browser canvas vs Node/jest mock preserving pure geometry boundaries without DOM access during test runs */
export function selectMeasurementProvider(config: Config): TextMeasurementProvider { 
  
  return typeof document !== 'undefined' ? new CanvasMeasurementProvider() : new MockMeasurementProvider(); 
}

/** Merge config.text with label's style override, preserving per-label overrides when changing a global text setting */
export function resolveTextStyle(label: LabelConfig, config: Config): TextStyle {
  return { ...config.text, ...(label.style ?? {}) };
}

/** Measure actual glyph ink extents relative to left/alphabetic origin via graphics-based alignment on real drawn pixels rather than advance widths */
function measureLabelMetrics(
  ctx: CanvasRenderingContext2D | null,
  text: string,
  t: TextStyle,
  pxPerMm: number,
  provider: TextMeasurementProvider
): { style: TextStyle; font: string; hscale: number; letterSpacingPx: number; strokePx: number; strokeMm: number | null; letterGapMm: number | null; x0: number; x1: number; y0: number; y1: number; inkCX: number; inkCY: number; inkW: number; inkH: number; drawText: boolean } {
  const fontSize = fontSizeFromHeight(t.height, pxPerMm, provider.getCapHeightRatio(t.font, t.weight));

  const hscale = horizontalScale(t.width, t.height);

  const letterSpacingPx = mmToPx(t.letterSpacing, pxPerMm);

  const font = `${t.weight} ${fontSize}px ${t.font}`;

  const ink = ctx ? provider.measureTextInk(ctx, text, font, letterSpacingPx) : null;

  const measured = provider.measureTextRendering({
    text,
    family: t.font,
    weight: t.weight,
    fontPx: fontSize,
    pxPerMm,
    hscale,
    letterSpacingPx,
    targetStrokeMm: t.thickness,
  });

  const strokePx = mmToPx(measured?.boostMm ?? 0, pxPerMm);

  const xPad = (strokePx * hscale) / 2;

  const yPad = strokePx / 2;

  const ascent = ink?.ascent ?? CAP_HEIGHT_RATIO * fontSize;

  const x0 = (ink?.xMin ?? -(ascent)) * hscale - xPad;

  const x1 = (ink?.xMax ?? ascent) * hscale + xPad;

  const y0 = -ascent - yPad;

  const y1 = (ink?.descent ?? 0) + yPad;

  const inkCX = (x0 + x1) / 2;

  const inkCY = (y0 + y1) / 2;

  return { 
    style: t, 
    font, 
    hscale, 
    letterSpacingPx, 
    strokePx, 
    strokeMm: measured?.strokeMm ?? null, 
    letterGapMm: measured?.letterGapMm ?? null, 
    x0, 
    x1, 
    y0, 
    y1, 
    inkCX, 
    inkCY, 
    inkW: x1 - x0, 
    inkH: y1 - y0, 
    drawText: true 
  };
}

function emptyLabelMetrics(t: TextStyle): { style: TextStyle; font: string; hscale: number; letterSpacingPx: number; strokePx: number; strokeMm: null; letterGapMm: null; x0: number; x1: number; y0: number; y1: number; inkCX: number; inkCY: number; inkW: number; inkH: number; drawText: boolean } {
  return { 
    style: t, 
    font: `1px ${t.font}`, 
    hscale: 1, 
    letterSpacingPx: 0, 
    strokePx: 0, 
    strokeMm: null, 
    letterGapMm: null, 
    x0: 0, 
    x1: 0, 
    y0: 0, 
    y1: 0, 
    inkCX: 0, 
    inkCY: 0, 
    inkW: 0, 
    inkH: 0, 
    drawText: false 
  };
}

interface LabelEntry {
  id: string;
  text: string;
  metrics: ReturnType<typeof measureLabelMetrics>;
  anchorX: number;
  anchorY: number;
  hasOwnBox: boolean;
}

/** Compute per-label geometry from config + provider measurements for JLCPCB rule engine */
function computeLabels(
  ctx: CanvasRenderingContext2D | null,
  config: Config,
  pxPerMm: number,
  provider: TextMeasurementProvider
): LabelRender[] {
  const { box, layout } = config;

  const padX = mmToPx(box.padX, pxPerMm);

  const padY = mmToPx(box.padY, pxPerMm);

  const rotation = (layout.orientation * Math.PI) / 180;

  const exactBoxW = Math.max(1, mmToPx(box.exactWidthMm, pxPerMm));

  const exactBoxH = Math.max(1, mmToPx(box.exactHeightMm, pxPerMm));

  const outlineMode = box.mode === 'outline';

  const availW = Math.max(0, exactBoxW - 2 * (outlineMode ? Math.max(box.padX, box.outlineWidthMm) : box.padX));

  const availH = Math.max(0, exactBoxH - 2 * (outlineMode ? Math.max(box.padY, box.outlineWidthMm) : box.padY));

  const entries: LabelEntry[] = [];

  let i = 0;

  for (const label of config.labels) { 
    if (!label.enabled) continue; 

    const baseStyle = resolveTextStyle(label, config);

    let metrics = measureLabelMetrics(ctx, label.text, baseStyle, pxPerMm, provider);

    if (box.exactSize && metrics.drawText) { 
      let scale = 1;

      for (let attempt = 0; attempt < 3; attempt++) { 
        const factor = fitScaleForBox(availW, availH, metrics.inkW, metrics.inkH);

        if (factor >= 0.999) break;

        if (factor <= 0) { 
          metrics = emptyLabelMetrics(baseStyle);
          break; 
        }

        scale *= factor;

        const scaled: TextStyle = { 
          ...baseStyle, 
          height: baseStyle.height * scale, 
          width: baseStyle.width * scale, 
          thickness: baseStyle.thickness * scale, 
          letterSpacing: baseStyle.letterSpacing * scale 
        };

        metrics = measureLabelMetrics(ctx, label.text, scaled, pxPerMm, provider); 
      } 
    }

    const anchorX = layout.originX + (layout.arrangement === 'row' ? i * layout.pitch : 0);

    const anchorY = layout.originY + (layout.arrangement === 'column' ? i * layout.pitch : 0);

    const hasOwnBox = label.showBox !== false && !config.plate.disableBoxes;

    entries.push({ 
      id: label.id, 
      text: label.text, 
      metrics, 
      anchorX, 
      anchorY, 
      hasOwnBox 
    });

    i++; 
  }

  const boxWidths = entries.map((entry) => 
    box.exactSize ? exactBoxW : entry.metrics.inkW + 2 * padX 
  );

  if (!box.exactSize && box.uniformWidth) { 
    const shared = uniformBoxWidth(boxWidths);
    if (shared !== null) boxWidths.fill(shared); 
  }

  return entries.map((entry, index) => { 
    const { metrics, hasOwnBox } = entry;

    const { x0, x1, y0, y1, inkCX, inkCY, inkW, inkH, style } = metrics;

    const boxW = boxWidths[index];

    const boxH = box.exactSize ? exactBoxH : inkH + 2 * padY;

    const offsetXPx = mmToPx(style.offsetX, pxPerMm);

    const offsetYPx = mmToPx(style.offsetY, pxPerMm);

    let centerX = entry.anchorX;

    let centerY = entry.anchorY;

    let inkOffsetX: number;

    let inkOffsetY: number;

    if (hasOwnBox) { 
      const inkOffset = inkOffsetInBox({ 
        boxW, 
        boxH, 
        inkW, 
        inkH, 
        padX: (outlineMode ? Math.max(box.padX, box.outlineWidthMm) : box.padX),
        padY: (outlineMode ? Math.max(box.padY, box.outlineWidthMm) : box.padY),
        hAlign: style.hAlign, 
        vAlign: style.vAlign, 
        offsetX: offsetXPx, 
        offsetY: offsetYPx 
      });

      inkOffsetX = inkOffset.x;
      inkOffsetY = inkOffset.y; 
    } else { 
      let boxCX: number;
      let boxCY: number;

      if (style.hAlign === 'left') boxCX = -x0 + inkCX; 
      else if (style.hAlign === 'right') boxCX = -x1 + inkCX; 
      else boxCX = 0;

      if (style.vAlign === 'top') boxCY = -y0 + inkCY; 
      else if (style.vAlign === 'bottom') boxCY = -y1 + inkCY; 
      else boxCY = 0;

      centerX = entry.anchorX + boxCX / pxPerMm;
      centerY = entry.anchorY + boxCY / pxPerMm;
      inkOffsetX = offsetXPx;
      inkOffsetY = offsetYPx; 
    }

    return { 
      id: entry.id, 
      text: entry.text, 
      centerX, 
      centerY, 
      rotation, 
      boxW, 
      boxH, 
      inkW, 
      inkH, 
      inkOffsetX, 
      inkOffsetY, 
      heightMm: style.height,
      targetStrokeMm: style.thickness,
      strokeMm: metrics.strokeMm, 
      letterGapMm: metrics.letterGapMm,
      showBox: entry.hasOwnBox 
    }; 
  }); 
}

function rotatedBounds(
  cx: number,
  cy: number,
  w: number,
  h: number,
  rotation: number
): Bounds {
  const hw = w / 2;
  const hh = h / 2;
  const cos = Math.cos(rotation);
  const sin = Math.sin(rotation);

  const corners: [number, number][] = [ 
    [-hw, -hh], 
    [hw, -hh], 
    [hw, hh], 
    [-hw, hh] 
  ];

  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const [x, y] of corners) { 
    const rx = cx + x * cos - y * sin;
    const ry = cy + x * sin + y * cos;

    if (rx < minX) minX = rx;

    if (rx > maxX) maxX = rx;

    if (ry < minY) minY = ry;

    if (ry > maxY) maxY = ry; 
  }

  return { minX, minY, maxX, maxY }; 
}

function inkBoundsForLabel(l: LabelRender, pxPerMm: number): Bounds {
  const cos = Math.cos(l.rotation);
  const sin = Math.sin(l.rotation);

  const cx = l.centerX * pxPerMm + l.inkOffsetX * cos - l.inkOffsetY * sin;

  const cy = l.centerY * pxPerMm + l.inkOffsetX * sin + l.inkOffsetY * cos;

  return rotatedBounds(cx, cy, l.inkW, l.inkH, l.rotation); 
}

function computeLayout(config: Config, labels: LabelRender[], pxPerMm: number): { plateInkClearanceMm: number | null; plateClipped: boolean } {
  const marginPx = mmToPx(config.export.margin, pxPerMm);

  const content = computeBounds(labels, pxPerMm);

  let plateBounds: Bounds;

  let explicitCanvas = false;

  if (config.plate.showPlate) { 
    const pm = mmToPx(config.plate.marginMm, pxPerMm);

    if (config.plate.widthMm > 0 && config.plate.heightMm > 0) { 
      const pw = mmToPx(config.plate.widthMm, pxPerMm);
      const ph = mmToPx(config.plate.heightMm, pxPerMm);

      const ccx = (content.minX + content.maxX) / 2;
      const ccy = (content.minY + content.maxY) / 2;

      plateBounds = { 
        minX: ccx - pw / 2, 
        minY: ccy - ph / 2, 
        maxX: ccx + pw / 2, 
        maxY: ccy + ph / 2 
      };
      explicitCanvas = true; 
    } else { 
      plateBounds = { 
        minX: content.minX - pm, 
        minY: content.minY - pm, 
        maxX: content.maxX + pm, 
        maxY: content.maxY + pm 
      }; 
    } 
  } else { 
    plateBounds = content; 
  }

  let plateInkClearancePx: number | null = null;
  let clipClearancePx: number | null = null;

  if (config.plate.showPlate && labels.length > 0) { 
    const forceNoBox = config.plate.disableBoxes;

    let inkClearance = Infinity;
    let clipClearance = Infinity;

    for (const l of labels) { 
      const hasBox = l.showBox && !forceNoBox;

      const drawn = hasBox 
        ? rotatedBounds(l.centerX * pxPerMm, l.centerY * pxPerMm, l.boxW, l.boxH, l.rotation) 
        : inkBoundsForLabel(l, pxPerMm);

      clipClearance = Math.min( 
        clipClearance, 
        drawn.minX - plateBounds.minX, 
        plateBounds.maxX - drawn.maxX, 
        drawn.minY - plateBounds.minY, 
        plateBounds.maxY - drawn.maxY 
      );

      const ink = inkBoundsForLabel(l, pxPerMm);

      inkClearance = Math.min( 
        inkClearance, 
        ink.minX - plateBounds.minX, 
        plateBounds.maxX - ink.maxX, 
        ink.minY - plateBounds.minY, 
        plateBounds.maxY - ink.maxY 
      ); 
    }

    plateInkClearancePx = Number.isFinite(inkClearance) ? inkClearance : null;
    clipClearancePx = Number.isFinite(clipClearance) ? clipClearance : null; 
  }

  const plateInkClearanceMm = 
    plateInkClearancePx !== null && pxPerMm > 0 ? plateInkClearancePx / pxPerMm : null;

  const plateClipped = clipClearancePx !== null && clipClearancePx < -1e-6;

  return { plateInkClearanceMm, plateClipped }; 
}

function computeBounds(labels: LabelRender[], pxPerMm: number): Bounds {
  let minX = Infinity;
  let minY = Infinity;
  let maxX = -Infinity;
  let maxY = -Infinity;

  for (const l of labels) { 
    const shapes = [ 
      rotatedBounds(l.centerX * pxPerMm, l.centerY * pxPerMm, l.boxW, l.boxH, l.rotation), 
      inkBoundsForLabel(l, pxPerMm) 
    ];

    for (const b of shapes) { 
      if (b.minX < minX) minX = b.minX;
      if (b.minY < minY) minY = b.minY;
      if (b.maxX > maxX) maxX = b.maxX;
      if (b.maxY > maxY) maxY = b.maxY; 
    } 
  }

  if (labels.length === 0) return { minX: 0, minY: 0, maxX: 0, maxY: 0 };

  return { minX, minY, maxX, maxY }; 
}

/** Build spec geometry including wall thickness/gap-to-next/ink dimensions for JLCPCB rule engine */
function buildSpecFromLabels(
  labels: LabelRender[],
  config: Config,
  pxPerMm: number
): SpecGeometry {
  const hasPlate = config.plate.showPlate;

  const forceNoBox = config.plate.disableBoxes;

  const outlineMode = config.box.mode === 'outline';

  const outlineMm = outlineMode ? Math.max(0, config.box.outlineWidthMm) : 0;

  const layout = computeLayout(config, labels, pxPerMm);

  const plateClearanceMm = 
    hasPlate && outlineMode && layout.plateInkClearanceMm !== null 
      ? Math.max(0, layout.plateInkClearanceMm - outlineMm) 
      : layout.plateInkClearanceMm;

  const inkBounds = labels.map((l) => inkBoundsForLabel(l, pxPerMm));

  const boxBounds = labels.map((l) => 
    rotatedBounds(l.centerX * pxPerMm, l.centerY * pxPerMm, l.boxW, l.boxH, l.rotation) 
  );

  const items: SpecLabelGeometry[] = labels.map((l, index) => { 
    const inkW = l.inkW;
    const inkH = l.inkH;
    const ownBox = l.showBox && !forceNoBox;
    const solid = outlineMode || (!hasPlate && !ownBox);

    const leftWall = l.inkOffsetX - l.inkW / 2 + l.boxW / 2;
    const rightWall = l.boxW / 2 - (l.inkOffsetX + l.inkW / 2);
    const topWall = l.inkOffsetY - l.inkH / 2 + l.boxH / 2;
    const bottomWall = l.boxH / 2 - (l.inkOffsetY + l.inkH / 2);

    const boxEdgeMm = Math.min(leftWall, rightWall, topWall, bottomWall) / pxPerMm;

    const wallMm = hasPlate 
      ? plateClearanceMm 
      : ownBox 
        ? Math.max(0, boxEdgeMm - outlineMm) 
        : null;

    let gapToNextMm: number | null = null;

    if (index < labels.length - 1) { 
      const row = config.layout.arrangement === 'row';

      const boxGap = row 
        ? boxBounds[index + 1].minX - boxBounds[index].maxX 
        : boxBounds[index + 1].minY - boxBounds[index].maxY;

      const inkGap = row 
        ? inkBounds[index + 1].minX - inkBounds[index].maxX 
        : inkBounds[index + 1].minY - inkBounds[index].maxY;

      const bothBoxes = l.showBox && !forceNoBox && labels[index + 1].showBox !== false && !config.plate.disableBoxes;
      const gap = !hasPlate && bothBoxes && boxGap >= 0 ? boxGap : inkGap;

      gapToNextMm = gap / pxPerMm; 
    }

    return { 
      id: `label-${index}`,
      text: l.text,
      heightMm: l.heightMm,
      targetStrokeMm: l.targetStrokeMm,
      strokeMm: l.strokeMm, 
      solid,
      inkWidthMm: inkW / pxPerMm, 
      inkHeightMm: inkH / pxPerMm, 
      wallMm,
      letterGapMm: l.letterGapMm,
      gapToNextMm 
    }; 
  });

  return { 
    labels: items,
    plateClearanceMm, 
    plateClipped: layout.plateClipped, 
    plateShown: hasPlate 
  }; 
}

/** Measure geometry JLCPCB rule engine needs at fixed measurement DPI independent of export resolution */
export function measureSpecGeometry(config: Config, dpi: number): SpecGeometry {
  const pxPerMm = pxPerMmFromDpi(dpi);

  const provider = selectMeasurementProvider(config);

  const labels = computeLabels(null, config, pxPerMm, provider);

  return buildSpecFromLabels(labels, config, pxPerMm);
}

