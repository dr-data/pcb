// Pure raster analysis used by JLCPCB compliance checks. Works on boolean ink mask (1 = ink), unit-testable without canvas/DOM access.
/** Analyze packed ink mask (width * height bytes, row major). Stroke estimate ignores runs <2px as antialiasing fringe/pointed terminal tips rather than real stems. */
export function analyzeInkMask(mask, width, height) {
    if (width <= 0 || height <= 0 || mask.length < width * height) {
        return { bounds: null, strokePx: null, letterGapPx: null };
    }
    const n = width * height;
    const hRun = new Int32Array(n);
    const colInk = new Uint8Array(width);
    let minX = width;
    let minY = height;
    let maxX = -1;
    let maxY = -1;
    // Horizontal runs + ink bounds/occupied columns in same pass
    for (let y = 0; y < height; y++) {
        const row = y * width;
        let run = 0;
        for (let x = 0; x < width; x++) {
            if (mask[row + x]) {
                run++;
                if (x < minX)
                    minX = x;
                if (x > maxX)
                    maxX = x;
                if (y < minY)
                    minY = y;
                if (y > maxY)
                    maxY = y;
                colInk[x] = 1;
            }
            else if (run > 0) {
                for (let k = x - run; k < x; k++)
                    hRun[row + k] = run;
                run = 0;
            }
        }
        if (run > 0) {
            for (let k = width - run; k < width; k++)
                hRun[row + k] = run;
        }
    }
    if (maxX < minX || maxY < minY)
        return { bounds: null, strokePx: null, letterGapPx: null };
    // Vertical runs combined with horizontal to estimate local thickness via histogram peak plateau averaging across hinting/antialiasing where stem alternates between adjacent values.
    const histogram = new Map();
    for (let x = 0; x < width; x++) {
        let run = 0;
        for (let y = 0; y < height; y++) {
            if (mask[y * width + x]) {
                run++;
            }
            else if (run > 0) {
                for (let k = y - run; k < y; k++) {
                    const v = Math.min(hRun[k * width + x], run);
                    if (v >= 2)
                        histogram.set(v, (histogram.get(v) ?? 0) + 1);
                }
                run = 0;
            }
        }
        if (run > 0) {
            for (let k = height - run; k < height; k++) {
                const v = Math.min(hRun[k * width + x], run);
                if (v >= 2)
                    histogram.set(v, (histogram.get(v) ?? 0) + 1);
            }
        }
    }
    // Dominant weighted average around peak plateau keeps estimate stable across hinting/AA noise.
    let peak = 0;
    for (const count of histogram.values())
        if (count > peak)
            peak = count;
    let strokePx = null;
    if (peak > 0) {
        let weighted = 0, pixels = 0;
        for (const [value, cnt] of histogram) {
            if (cnt >= peak * 0.92) {
                weighted += value * cnt;
                pixels += cnt;
            }
        }
        strokePx = pixels > 0 ? weighted / pixels : null;
    }
    // Internal empty column runs = inter-character gaps from inked→empty transitions within bounds span only.
    let letterGapPx = null, emptyRun = 0;
    for (let x = minX; x <= maxX; x++) {
        if (colInk[x]) {
            if (emptyRun > 0 && (letterGapPx === null || emptyRun < letterGapPx))
                letterGapPx = emptyRun;
            emptyRun = 0;
        }
        else
            emptyRun++;
    }
    return { bounds: { minX, minY, maxX, maxY }, strokePx, letterGapPx };
}
//# sourceMappingURL=inkMetrics.js.map