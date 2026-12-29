// Convert a packed 1-bit ink mask into KiCad footprint (.kicad_mod) with merged fp_poly rectangles
import { clampSingleIndex } from './exportOptions';
export class FootprintError extends Error {
    constructor(message) { super(message); this.name = 'FootprintError'; }
}
/** Convert a packed 1-bit ink mask (`width * height`, row-major, 1 = ink) into KiCad footprint (.kicad_mod). Pure, no canvas/DOM access — browser port of img2mod approach. */
export function binaryMaskToFootprint(mask, width, height, options) {
    if (!Number.isFinite(options.pixelSizeMm) || options.pixelSizeMm <= 0)
        throw new FootprintError('Pixel size must be greater than zero.');
    if (width <= 0 || height <= 0)
        throw new FootprintError('The rendered image is empty.');
    if (mask.length < width * height)
        throw new FootprintError('The ink mask is smaller than the image dimensions.');
    const maxPolygons = options.maxPolygons ?? 100000;
    const rects = [];
    let inkPixels = 0;
    let active = new Map();
    for (let y = 0; y < height; y++) {
        const row = y * width;
        const next = new Map();
        let x = 0;
        while (x < width) {
            if (!mask[row + x]) {
                x++;
                continue;
            }
            const x0 = x;
            while (x < width && mask[row + x])
                x++;
            const x1 = x;
            inkPixels += x1 - x0;
            const key = `${x0}:${x1}`;
            const previous = active.get(key);
            if (previous && previous.y1 === y) {
                // Extend the rectangle from the row above.
                previous.y1 = y + 1;
                next.set(key, previous);
            }
            else {
                next.set(key, { x0, x1, y0: y, y1: y + 1 });
            }
        }
        // Rectangles that do not continue into this row are complete.
        for (const [key, rect] of active) {
            if (!next.has(key))
                rects.push(rect);
        }
        active = next;
        if (rects.length + active.size > maxPolygons)
            throw new FootprintError(`This pixel size would create more than ${maxPolygons.toLocaleString()} polygons. Increase the pixel size.`);
    }
    for (const rect of active.values())
        rects.push(rect);
    rects.sort((a, b) => a.y0 - b.y0 || a.x0 - b.x0);
    const pixelSize = options.pixelSizeMm;
    const widthMm = width * pixelSize;
    const heightMm = height * pixelSize;
    const originXPx = options.originPx ? options.originPx.x : options.center ? width / 2 : 0;
    const originYPx = options.originPx ? options.originPx.y : options.center ? height / 2 : 0;
    const offsetX = originXPx * pixelSize;
    const offsetY = originYPx * pixelSize;
    // Determine layer suffix and name sanitisation.
    const layerSuffix = `_${options.layer.replace('.', '_')}`;
    const name = `${sanitizeName(options.name).slice(0, 120 - layerSuffix.length)}${layerSuffix}`;
    const isBack = options.layer === 'B.SilkS';
    const cupLayer = isBack ? 'B.Cu' : 'F.Cu';
    const referenceLayer = isBack ? 'B.SilkS' : 'F.SilkS';
    const fabLayer = isBack ? 'B.Fab' : 'F.Fab';
    // Generate description string with dimensions and per-pixel size info.
    const description = `Knockout artwork from PCB Knockout Generator - ${widthMm.toFixed(2)} x ${heightMm.toFixed(2)} mm - ${pixelSize.toFixed(4)} mm/pixel`.replace(/["\\]/g, ' ');
    // Construct header block for KiCad footprint format (version/generator/layer/at/descr/fp_text).
    const header = `(footprint "${name}"\n` + `  (version 20211014)\n` + `  (generator pcb-silkscreen-knockout-generator)\n` + `  (layer "${cupLayer}")\n` + `  (at 0 0)\n` + `  (descr "${description}")\n`
        + `  (fp_text reference "REF**" (at 0 0) (layer "${referenceLayer}") hide\n` + `    (effects (font (size 1 1) (thickness 0.15)))\n` + `  )\n`
        + `  (fp_text value "${name}" (at 0 0) (layer "${fabLayer}") hide\n` + `    (effects (font (size 1 1) (thickness 0.15)))\n` + `  )\n`;
    const parts = [header];
    for (const rect of rects) {
        const x0 = formatCoord(rect.x0 * pixelSize - offsetX);
        const y0 = formatCoord(rect.y0 * pixelSize - offsetY);
        const x1 = formatCoord(rect.x1 * pixelSize - offsetX);
        const y1 = formatCoord(rect.y1 * pixelSize - offsetY);
        parts.push(`  (fp_poly\n` + `    (pts\n` + `      (xy ${x0} ${y0})\n` + `      (xy ${x1} ${y0})\n` + `      (xy ${x1} ${y1})\n` + `      (xy ${x0} ${y1})\n` + `    )\n`
            + `    (stroke (width 0.01) (type solid))\n` + `    (fill solid)\n` + `    (layer "${options.layer}")\n` + `  )\n`);
    }
    parts.push(')\n');
    const text = parts.join('');
    return { name, text, polygonCount: rects.length, widthMm, heightMm, inkPixels, bytes: text.length };
}
/** Number formatting with 0.0001 mm precision without trailing zeroes. */
function formatCoord(value) { const rounded = Math.round(value * 10000) / 10000; return rounded === 0 ? '0' : String(rounded); }
/** KiCad-safe footprint name sanitised further below. */
export function sanitizeName(raw) { const name = raw.replace(/[^A-Za-z0-9_.-]+/g, '_').replace(/^[_.-]+|[_.-]+$/g, '').slice(0, 120); return name || 'silkscreen_knockout'; }
/** File/footprint name for current design based on enabled labels or single capture. Mirrors PNG export naming: joined by underscores with sanitised tokens per label text. */
export function footprintBaseName(config) { const singleIndex = clampSingleIndex(config.export.singleIndex, config.labels.length); const labels = config.export.capture === 'single' ? [config.labels[singleIndex]] : config.labels.filter(label => label.enabled); const token = (text) => text.replace(/[^A-Za-z0-9]+/g, '_').replace(/^_+|_+$/g, ''); return ((labels.map((label) => token(label.text)).join('_') || 'silkscreen_knockout')).slice(0, 120); }
//# sourceMappingURL=footprint.js.map