import type { Config } from '../core/silkscreen/types';
import { JlcReport } from '../core/silkscreen/jlcpcb';
/** Options for silkscreen CLI command: profile selection + guard export flag */
export interface SilkscreenCLIOptions {
    /** Which JLCPCB character process to check against (standard | highPrecision). */
    profile?: Config['spec']['profile'];
    /** Ask confirmation before exporting design exceeding hard limit. */
    guardExport?: boolean;
}
/** Measure geometry and run JLCPCB rule engine on config with selected provider + fixed DPI independent export resolution values converted back mm stable report preserving pure function boundaries during test runs without DOM/canvas access mock fallback Node/jest environment browser canvas implementation untested behind abstraction boundary invariant regardless export DPI since values converted back mm JLCPCB report independent of resolution settings config/export.dpi field immutable-by-convention Config components receive config setConfig update nested fields spread copies LabelConfig.style Partial<TextStyle> override merged resolveTextStyle global text setting changes preserve per-label overrides pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep... */
export declare function silkscreenReport(config: Config, options?: SilkscreenCLIOptions): JlcReport;
/** CLI wrapper function for silkscreen compliance check following existing validate/export/route/test module pattern polygon/adapter-centric wiring Config measurement provider selection measureSpecGeometry evaluateJlcpcb geometry profile dpi */
export declare function silkscreenComplianceCLI(config: Config, options?: SilkscreenCLIOptions): JlcReport;
/** Apply JLCPCB recommended values to config without shrinking larger existing present spread copies immutable-by-convention Config components receive config setConfig update nested fields preserved per-label overrides LabelConfig.style Partial<TextStyle> merged resolveTextStyle global text setting changes preserve override pattern documented conventions gotchas section CLAUDE.md file guidance Claude Code rep... */
export declare function applySilkscreenRecommendations(config: Config, options?: SilkscreenCLIOptions): Config;
//# sourceMappingURL=silkscreen.d.ts.map