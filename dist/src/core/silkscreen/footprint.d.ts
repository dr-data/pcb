import type { Config } from './types';
/** Browser port of img2mod approach (Matthew Beckler / Wayne and Layne, GPLv2): merges horizontal/vertical pixel runs into rectangles first to cover exactly the same area without hundreds of thousands of polygons for text-sized artwork. */
export type FootprintLayer = 'F.SilkS' | 'B.SilkS' | 'F.Mask';
export interface FootprintOptions {
    /** Physical size of one bitmap pixel, in millimetres. */
    pixelSizeMm: number;
    /** Which layer the artwork polygons are placed on. */
    layer: FootprintLayer;
    /** Put the graphic's centre at the footprint origin. */
    center: boolean;
    /** Optional pixel coordinate that becomes the footprint origin; overrides center. */
    originPx?: {
        x: number;
        y: number;
    };
    /** Footprint name (sanitised further below). */
    name: string;
    /** Safety limit; throws `FootprintError` above it. */
    maxPolygons?: number;
}
export interface FootprintResult {
    /** Sanitised footprint name (also used for the file name). */
    name: string;
    /** Full .kicad_mod text. */
    text: string;
    polygonCount: number;
    widthMm: number;
    heightMm: number;
    inkPixels: number;
    /** UTF-8 byte length of `text` (ASCII in practice). */
    bytes: number;
}
export declare class FootprintError extends Error {
    constructor(message: string);
}
/** Convert a packed 1-bit ink mask (`width * height`, row-major, 1 = ink) into KiCad footprint (.kicad_mod). Pure, no canvas/DOM access — browser port of img2mod approach. */
export declare function binaryMaskToFootprint(mask: Uint8Array, width: number, height: number, options: FootprintOptions): FootprintResult;
/** KiCad-safe footprint name sanitised further below. */
export declare function sanitizeName(raw: string): string;
/** File/footprint name for current design based on enabled labels or single capture. Mirrors PNG export naming: joined by underscores with sanitised tokens per label text. */
export declare function footprintBaseName(config: Config): string;
//# sourceMappingURL=footprint.d.ts.map