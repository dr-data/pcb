export interface InkBounds {
    minX: number;
    minY: number;
    maxX: number;
    maxY: number;
}
export interface InkAnalysis {
    /** Bounding box of all inked pixels, or null for an empty mask */
    bounds: InkBounds | null;
    /** Dominant stroke width in px (most common min(hRun,vRun) over glyph). Null when mask is empty. */
    strokePx: number | null;
    /** Narrowest empty column run between two inked columns = inter-character gap. Null for single-char text or no internal gap. */
    letterGapPx: number | null;
}
/** Analyze packed ink mask (width * height bytes, row major). Stroke estimate ignores runs <2px as antialiasing fringe/pointed terminal tips rather than real stems. */
export declare function analyzeInkMask(mask: Uint8Array, width: number, height: number): InkAnalysis;
//# sourceMappingURL=inkMetrics.d.ts.map