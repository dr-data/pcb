// Silkscreen layout geometry math for label positioning and scaling
/** Approximate ratio of a font's cap height to its font-size. */
export const CAP_HEIGHT_RATIO = 0.72;
export function mmToPx(mm, pxPerMm) {
    return mm * pxPerMm;
}
export function pxToMm(px, pxPerMm) {
    return px / pxPerMm;
}
export function pxPerMmFromDpi(dpi) {
    return dpi / 25.4;
}
/** Font-size (px) needed so the actual cap height equals `heightMm`. */
export function fontSizeFromHeight(heightMm, pxPerMm, capHeightRatio = CAP_HEIGHT_RATIO) {
    const ratio = capHeightRatio > 0 ? capHeightRatio : CAP_HEIGHT_RATIO;
    return mmToPx(heightMm, pxPerMm) / ratio;
}
/** Horizontal glyph scale applied to match KiCad's width/height sizing. */
export function horizontalScale(widthMm, heightMm) {
    if (heightMm <= 0)
        return 1;
    return widthMm / heightMm;
}
/** Uniform scale that makes ink fit inside the available area without upscaling. */
export function fitScaleForBox(availW, availH, inkW, inkH) {
    if (inkW <= 0 && inkH <= 0)
        return 1;
    if (availW <= 0 || availH <= 0)
        return 0;
    const byWidth = inkW > 0 ? availW / inkW : Infinity;
    const byHeight = inkH > 0 ? availH / inkH : Infinity;
    const scale = Math.min(1, byWidth, byHeight);
    return Number.isFinite(scale) && scale > 0 ? scale : 0;
}
/** Ink centre offset after alignment, padding, and numeric offset. */
export function inkOffsetInBox(args) {
    const { boxW, boxH, inkW, inkH, padX, padY, hAlign, vAlign, offsetX, offsetY } = args;
    let x;
    if (hAlign === 'left')
        x = -boxW / 2 + padX + offsetX + inkW / 2;
    else if (hAlign === 'right')
        x = boxW / 2 - padX + offsetX - inkW / 2;
    else
        x = offsetX;
    let y;
    if (vAlign === 'top')
        y = -boxH / 2 + padY + offsetY + inkH / 2;
    else if (vAlign === 'bottom')
        y = boxH / 2 - padY + offsetY - inkH / 2;
    else
        y = offsetY;
    return { x, y };
}
/** Width shared by every box when uniform sizing is enabled. */
export function uniformBoxWidth(boxWidths) {
    if (boxWidths.length === 0)
        return null;
    return Math.max(...boxWidths);
}
/** Compute a label's box dimensions from text + padding. */
export function computeLabelDims(textWidthPx, textHeightPx, padXPx, padYPx) {
    return {
        textWidthPx,
        textHeightPx,
        boxWidthPx: textWidthPx + 2 * padXPx,
        boxHeightPx: textHeightPx + 2 * padYPx,
    };
}
/** Center position of the i-th enabled label after strip layout. */
export function labelCenter(i, pitchMm, arrangement) {
    if (arrangement === 'row')
        return { x: i * pitchMm, y: 0 };
    return { x: 0, y: i * pitchMm };
}
//# sourceMappingURL=layout.js.map