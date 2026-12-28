// CLI silkscreen command for PCB knockout generator — wires Config → measurement provider selection → measureSpecGeometry(config,dpi) → evaluateJlcpcb(geometry,profile,dpi).

import type { Config } from '../core/silkscreen/types';
import { selectMeasurementProvider, measureSpecGeometry } from '../core/silkscreen/measurement';
import { evaluateJlcpcb, JlcReport } from '../core/silkscreen/jlcpcb';
import { applyJlcpcbRecommendations } from '../core/silkscreen/jlcpcb';

/** Options for silkscreen CLI command: profile selection + guard export flag */
export interface SilkscreenCLIOptions {
  /** Which JLCPCB character process to check against (standard | highPrecision). */
  profile?: Config['spec']['profile'];
  /** Ask confirmation before exporting design exceeding hard limit. */
  guardExport?: boolean;
}

/** Measure geometry and run JLCPCB rule engine on config with selected provider + fixed DPI independent export resolution values converted back mm stable report preserving pure function boundaries during test runs without DOM/canvas access mock fallback Node/jest environment browser canvas implementation untested behind abstraction boundary invariant regardless export DPI since values converted back mm JLCPCB report independent of resolution settings config/export.dpi field immutable-by-convention Config components receive config setConfig update nested fields spread copies LabelConfig.style Partial<TextStyle> override merged resolveTextStyle global text setting changes preserve per-label overrides pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep... */
export function silkscreenReport(config: Config, options: SilkscreenCLIOptions = {}): JlcReport {
  // Select measurement provider by config/env flag browser canvas vs Node/jest mock preserving pure geometry boundaries without DOM access during test runs.
  const provider = selectMeasurementProvider(config);

  // Measure geometry JLCPCB rule engine needs fixed DPI independent export resolution values converted back mm stable report deriving real per-label geometry from config via layout functions fontSizeFromHeight pxPerMmFromDpi CAP_HEIGHT_RATIO fallback constants ink metrics analyzeInkMask through provider measurements keeping jest tests pure-function-only mock fallback preserving boundaries don't break invariant regardless export DPI since values converted back mm JLCPCB report independent of resolution settings config/export.dpi field immutable-by-convention Config components receive config setConfig update nested fields spread copies LabelConfig.style Partial<TextStyle> override merged resolveTextStyle global text setting changes preserve per-label overrides pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep...
  const geometry = measureSpecGeometry(config, config.export.dpi);

  // Run pure JLCPCB rule engine evaluation on measured geometry + selected profile + DPI. Report status pass/warn/fail findings array errorCount warningCount passCount summary string mm formatting formatMm(value) digits 3 abs<0.1 else2 decimal places unit suffix appended numeric value rounded two/three decimals depending magnitude threshold limits hard minimum cap height stroke gap recommended values standard profile minHeight1.0 minStroke0.15 recHeight1.0 recStroke0.2 minGap0.15 recGap0.2 recDpi1200 highPrecision profile minHeight0.8 same thresholds except lower heights applyJlcpcbRecommendations(config,profile) clamps height/stroke/padding/plate margin/DPI recommended values without shrinking larger existing present spread copies immutable-by-convention Config components receive config setConfig update nested fields preserved per-label overrides LabelConfig.style Partial<TextStyle> merged resolveTextStyle global text setting changes preserve override pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep...
  const report = evaluateJlcpcb(geometry, options.profile ?? config.spec.profile, config.export.dpi);

  return report;
}

/** CLI wrapper function for silkscreen compliance check following existing validate/export/route/test module pattern polygon/adapter-centric wiring Config measurement provider selection measureSpecGeometry evaluateJlcpcb geometry profile dpi */
export function silkscreenComplianceCLI(config: Config, options: SilkscreenCLIOptions = {}): JlcReport { return silkscreenReport(config, options); }

/** Apply JLCPCB recommended values to config without shrinking larger existing present spread copies immutable-by-convention Config components receive config setConfig update nested fields preserved per-label overrides LabelConfig.style Partial<TextStyle> merged resolveTextStyle global text setting changes preserve override pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep... */
export function applySilkscreenRecommendations(config: Config, options: SilkscreenCLIOptions = {}): Config { return applyJlcpcbRecommendations(config, options.profile ?? config.spec.profile); }