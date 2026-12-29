import type { Arrangement, HAlign, VAlign } from './types';
export interface Rect {
    x: number;
    y: number;
    w: number;
    h: number;
}
export interface LabelDims {
    textWidthPx: number;
    textHeightPx: number;
    boxWidthPx: number;
    boxHeightPx: number;
}
/** Approximate ratio of a font's cap height to its font-size. */
export declare const CAP_HEIGHT_RATIO = 0.72;
export declare function mmToPx(mm: number, pxPerMm: number): number;
export declare function pxToMm(px: number, pxPerMm: number): number;
export declare function pxPerMmFromDpi(dpi: number): number;
/** Font-size (px) needed so the actual cap height equals `heightMm`. */
export declare function fontSizeFromHeight(heightMm: number, pxPerMm: number, capHeightRatio?: number): number;
/** Horizontal glyph scale applied to match KiCad's width/height sizing. */
export declare function horizontalScale(widthMm: number, heightMm: number): number;
/** Uniform scale that makes ink fit inside the available area without upscaling. */
export declare function fitScaleForBox(availW: number, availH: number, inkW: number, inkH: number): number;
/** Ink centre offset after alignment, padding, and numeric offset. */
export declare function inkOffsetInBox(args: {
    boxW: number;
    boxH: number;
    inkW: number;
    inkH: number;
    padX: number;
    padY: number;
    hAlign: HAlign;
    vAlign: VAlign;
    offsetX: number;
    offsetY: number;
}): {
    x: number;
    y: number;
};
/** Width shared by every box when uniform sizing is enabled. */
export declare function uniformBoxWidth(boxWidths: number[]): number | null;
/** Compute a label's box dimensions from text + padding. */
export declare function computeLabelDims(textWidthPx: number, textHeightPx: number, padXPx: number, padYPx: number): LabelDims;
/** Center position of the i-th enabled label after strip layout. */
export declare function labelCenter(i: number, pitchMm: number, arrangement: Arrangement): {
    x: number;
    y: number;
};
//# sourceMappingURL=layout.d.ts.map