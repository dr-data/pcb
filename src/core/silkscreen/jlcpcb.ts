// JLCPCB character design rules evaluation for silkscreen compliance

import type { Config, JlcProfile, LabelConfig, TextStyle } from './types';

/** Source: https://jlcpcb.com/blog/character-design-specifications */
export const JLCPCB_SPEC_URL = 'https://jlcpcb.com/blog/character-design-specifications';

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

export const JLC_THRESHOLDS: Record<JlcProfile, JlcThresholds> = {
  standard: {
    label: 'Standard silkscreen',
    minHeight: 1.0,
    minStroke: 0.15,
    recHeight: 1.0,
    recStroke: 0.2,
    minGap: 0.15,
    recGap: 0.2,
    recDpi: 1200,
  },
  highPrecision: {
    label: 'High-precision characters',
    minHeight: 0.8,
    minStroke: 0.1,
    recHeight: 1.0,
    recStroke: 0.2,
    minGap: 0.15,
    recGap: 0.2,
    recDpi: 1200,
  },
};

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

export function formatMm(value: number): string {
  if (!Number.isFinite(value)) return '—';
  const abs = Math.abs(value);
  const digits = abs < 0.1 ? 3 : 2;
  return `${value.toFixed(digits)} mm`;
}

function below(value: number, limit: number): boolean {
  return value < limit - 1e-6;
}

function offenderText(
  labels: SpecLabelGeometry[],
  values: (number | null)[],
  limit: number,
  unit: 'mm' | 'raw' = 'mm'
): string {
  const rows: { name: string; value: number }[] = [];
  labels.forEach((label, index) => {
    const value = values[index];
    if (value === null || !below(value, limit)) return;
    rows.push({ name: label.text || '(blank)', value });
  });
  if (rows.length === 0) return '';
  rows.sort((a, b) => a.value - b.value);
  const shown = rows.slice(0, 3).map(row => `${row.name} (${unit === 'mm' ? formatMm(row.value) : row.value.toFixed(1)})`).join(', ');
  const more = rows.length > 3 ? ` and ${rows.length - 3} more` : '';
  return `Affected: ${shown}${more}.`;
}

function minOf(values: (number | null)[]): number | null {
  let min: number | null = null;
  for (const value of values) {
    if (value === null || !Number.isFinite(value)) continue;
    if (min === null || value < min) min = value;
  }
  return min;
}

function gapStatus(value: number, thresholds: JlcThresholds): SpecStatus {
  if (below(value, thresholds.minGap)) return 'fail';
  if (below(value, thresholds.recGap)) return 'warn';
  return 'pass';
}

function gapFix(what: 'characters' | 'labels'): string {
  return what === 'characters' ? 'Increase Text to Letter spacing.' : 'Increase Layout to Pitch so labels have more room.';
}

/** Check a measured design against the selected JLCPCB process. Pure, no canvas/DOM access. */
export function evaluateJlcpcb(
  geometry: SpecGeometry,
  profile: JlcProfile,
  dpi: number
): JlcReport {
  const thresholds = JLC_THRESHOLDS[profile];
  const labels = geometry.labels;
  const findings: SpecFinding[] = [];

  if (labels.length === 0) {
    return {
      profile,
      thresholds,
      status: 'pass',
      findings: [{ id: 'labels', title: 'Labels', status: 'note', detail: 'Add at least one enabled label.' }],
      errorCount: 0,
      warningCount: 0,
      passCount: 0,
      summary: 'No enabled labels',
      minHeightMm: 0,
      minGapMm: null,
      minStrokeMm: null,
    };
  }

  const heights = labels.map(label => label.heightMm);
  const minHeight = Math.min(...heights);
  findings.push(heightFinding(labels, heights, minHeight, thresholds));

  const strokes = labels.map(label => label.strokeMm);
  const minStroke = minOf(strokes);
  findings.push(strokeFinding(labels, minStroke, thresholds, geometry.labels.some(l => l.solid)));

  const letterGaps = labels.map(label => label.letterGapMm);
  const minLetterGap = minOf(letterGaps);
  findings.push(letterGapFinding(labels, letterGaps, minLetterGap, thresholds));

  const labelGaps = labels.map(label => label.gapToNextMm);
  const minLabelGap = minOf(labelGaps);
  findings.push(labelGapFinding(labels, labelGaps, minLabelGap, thresholds));

  const walls = labels.map(label => label.wallMm);
  const minWall = minOf(walls);
  if (minWall !== null) {
    findings.push(wallFinding(labels, walls, minWall, thresholds, geometry.plateShown));
  }

  if (geometry.plateShown) {
    findings.push(plateFinding(geometry));
  }

  const features = [minWall, minLetterGap, minLabelGap, minStroke].filter(value => value !== null && Number.isFinite(value)) as number[];
  const minFeature = features.length > 0 ? Math.min(...features) : thresholds.minGap;
  findings.push(dpiFinding(minFeature, dpi, thresholds));

  findings.push({ id: 'pads', title: 'Pad & exposed-copper clearance', status: 'note', detail: 'Not checkable here. Keep silkscreen at least 0.25 mm from pads.' });

  const errorCount = findings.filter(f => f.status === 'fail').length;
  const warningCount = findings.filter(f => f.status === 'warn').length;
  const passCount = findings.filter(f => f.status === 'pass').length;
  const status: JlcReport['status'] = errorCount > 0 ? 'fail' : warningCount > 0 ? 'warn' : 'pass';

  return {
    profile,
    thresholds,
    status,
    findings,
    errorCount,
    warningCount,
    passCount,
    summary: status === 'fail' ? `${errorCount} JLCPCB limit${errorCount === 1 ? '' : 's'} exceeded` : status === 'warn' ? `Meets minimums, ${warningCount} recommendation${warningCount === 1 ? '' : 's'} remaining.` : `Meets ${thresholds.label.toLowerCase()} limits`,
    minHeightMm: minHeight,
    minGapMm: minOf([minWall, minLetterGap, minLabelGap]),
    minStrokeMm: minStroke,
  };
}

function heightFinding(labels: SpecLabelGeometry[], heights: number[], minHeight: number, thresholds: JlcThresholds): SpecFinding {
  const status = below(minHeight, thresholds.minHeight) ? 'fail' : below(minHeight, thresholds.recHeight) ? 'warn' : 'pass';
  return { id: 'height', title: 'Character height', status, valueText: formatMm(minHeight), limitText: `>= ${formatMm(thresholds.minHeight)}`, detail: `${thresholds.label.toLowerCase()} compliance check.` };
}

function strokeFinding(labels: SpecLabelGeometry[], minStroke: number | null, thresholds: JlcThresholds, hasSolid: boolean): SpecFinding {
  if (minStroke === null) return { id: 'stroke', title: 'Character stroke', status: 'na', detail: 'Unmeasurable.' };
  const status = below(minStroke, thresholds.minStroke) ? 'fail' : below(minStroke, thresholds.recStroke) ? 'warn' : 'pass';
  const ratioLabel = labels.reduce((worst, label) => { if (label.strokeMm === null || worst === null) return worst; return label.heightMm / label.strokeMm < Infinity ? label : worst }, null as SpecLabelGeometry | null);
  const ratio = ratioLabel && ratioLabel.strokeMm !== null ? ratioLabel.heightMm / ratioLabel.strokeMm : null;
  return { id: 'stroke', title: 'Character stroke', status, valueText: formatMm(minStroke), limitText: `>= ${formatMm(thresholds.minStroke)}`, detail: `${hasSolid ? 'Measured from rendered glyphs.' : 'Knockout mode negative space'}${ratio !== null ? ` Stroke:height ~ 1:${ratio.toFixed(1)}.` : ''}` };
}

function letterGapFinding(labels: SpecLabelGeometry[], gaps: (number | null)[], minGap: number | null, thresholds: JlcThresholds): SpecFinding {
  if (minGap === null) return { id: 'letter-gap', title: 'Gap between characters', status: 'na', detail: 'Single-character labels.' };
  const status = gapStatus(minGap, thresholds);
  return { id: 'letter-gap', title: 'Gap between characters', status, valueText: formatMm(minGap), limitText: `>= ${formatMm(thresholds.minGap)}`, detail: `${status === 'pass' ? 'Wide enough.' : status === 'warn' ? `Below recommended gap (${formatMm(thresholds.recGap)})` : 'Too close'}${offenderText(labels, gaps, thresholds.minGap)}` };
}

function labelGapFinding(labels: SpecLabelGeometry[], gaps: (number | null)[], minGap: number | null, thresholds: JlcThresholds): SpecFinding {
  if (minGap === null) return { id: 'label-gap', title: 'Gap between labels', status: 'na', detail: 'Only one enabled label.' };
  const status = gapStatus(minGap, thresholds);
  return { id: 'label-gap', title: 'Gap between labels', status, valueText: formatMm(minGap), limitText: `>= ${formatMm(thresholds.minGap)}`, detail: `${status === 'pass' ? 'Separated enough.' : minGap < 0 ? 'Labels overlap.' : status === 'warn' ? `Below recommended gap (${formatMm(thresholds.recGap)})` : 'Too close'}${offenderText(labels, gaps, thresholds.minGap)}` };
}

function wallFinding(labels: SpecLabelGeometry[], walls: (number | null)[], minWall: number, thresholds: JlcThresholds, plateShown: boolean): SpecFinding {
  const status = gapStatus(minWall, thresholds);
  return { id: 'wall', title: 'Ink wall around knockout text', status, valueText: formatMm(minWall), limitText: `>= ${formatMm(thresholds.minGap)}`, detail: `${plateShown ? 'Plate edge' : 'Box padding'}${status === 'pass' ? ' wide enough.' : status === 'warn' ? ` below recommended (${formatMm(thresholds.recGap)})` : ' too thin'}${offenderText(labels, walls, thresholds.minGap)}` };
}

function plateFinding(geometry: SpecGeometry): SpecFinding {
  if (geometry.plateClipped) return { id: 'plate', title: 'Plate contains the labels', status: 'fail', detail: 'Fixed-size canvas cuts off labels.' };
  return { id: 'plate', title: 'Plate contains the labels', status: 'pass', valueText: geometry.plateClearanceMm !== null ? formatMm(geometry.plateClearanceMm) : undefined, detail: `All drawn labels fit inside the plate${geometry.plateClearanceMm !== null ? `, nearest glyph ink ${formatMm(geometry.plateClearanceMm)} from edge.` : '.'}` };
}

function dpiFinding(featureMm: number, dpi: number, thresholds: JlcThresholds): SpecFinding {
  const px = (featureMm * dpi) / 25.4;
  return { id: 'dpi', title: 'Export resolution', status: px < 2 ? 'fail' : px < 4 ? 'warn' : 'pass', valueText: `${px.toFixed(1)} px @ ${dpi} DPI`, limitText: '>= 4 px on narrowest feature', detail: `Narrowest feature ${formatMm(featureMm)} to ${px.toFixed(1)} px. Blocky edges when traced below ~4 px.` };
}

/** Clamp the design to JLCPCB's recommended values without shrinking anything larger already present. */
export function applyJlcpcbRecommendations(config: Config, profile: JlcProfile): Config {
  const thresholds = JLC_THRESHOLDS[profile];
  return { ...config, spec: { ...config.spec, profile }, text: clampStyle(config.text), box: { ...config.box, padX: Math.max(config.box.padX, thresholds.recGap), padY: Math.max(config.box.padY, thresholds.recGap) }, plate: { ...config.plate, marginMm: Math.max(config.plate.marginMm, thresholds.recGap) }, export: { ...config.export, dpi: Math.max(config.export.dpi, thresholds.recDpi) } };
}

function clampStyle(style: TextStyle): TextStyle { return { ...style, height: Math.max(style.height, JLC_THRESHOLDS.standard.recHeight), thickness: Math.max(style.thickness, JLC_THRESHOLDS.standard.recStroke) }; }