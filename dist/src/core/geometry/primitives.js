// Geometry primitives for PCB board outlines
// Supports: rectangle, line, polyline, polygon, circle, arc
// Convert coordinates between units
export function convertUnits(point, from, to) {
    const factor = from === 'mm' && to === 'mil' ? 39.37007874 : 1 / 39.37007874;
    return {
        x: point.x * factor,
        y: point.y * factor,
    };
}
// Create a rectangle primitive
export function createRectangle(x, y, width, height) {
    const segments = [
        { start: { x: x, y: y }, end: { x: x + width, y: y } },
        { start: { x: x + width, y: y }, end: { x: x + width, y: y + height } },
        { start: { x: x + width, y: y + height }, end: { x: x, y: y + height } },
        { start: { x: x, y: y + height }, end: { x: x, y: y } },
    ];
    return {
        type: 'RECT',
        segments,
        arcs: [],
        holes: [],
    };
}
// Create a polyline primitive
export function createPolyline(points) {
    const segments = [];
    for (let i = 0; i < points.length - 1; i++) {
        segments.push({
            start: points[i],
            end: points[i + 1],
        });
    }
    return {
        type: 'POLYLINE',
        segments,
        arcs: [],
        holes: [],
    };
}
// Create a polygon primitive
export function createPolygon(points, holes = []) {
    const closedPoints = [...points, points[0]];
    const segments = createPolyline(closedPoints).segments;
    return {
        type: 'POLYGON',
        segments,
        arcs: [],
        holes,
    };
}
// Create a circle primitive
export function createCircle(center, radius) {
    // Approximate circle with line segments
    const segments = [];
    const numSegments = 64;
    for (let i = 0; i < numSegments; i++) {
        const angle1 = (2 * Math.PI * i) / numSegments;
        const angle2 = (2 * Math.PI * (i + 1)) / numSegments;
        const x1 = center.x + radius * Math.cos(angle1);
        const y1 = center.y + radius * Math.sin(angle1);
        const x2 = center.x + radius * Math.cos(angle2);
        const y2 = center.y + radius * Math.sin(angle2);
        segments.push({
            start: { x: x1, y: y1 },
            end: { x: x2, y: y2 },
        });
    }
    return {
        type: 'CIRCLE',
        segments,
        arcs: [],
        holes: [],
    };
}
//# sourceMappingURL=primitives.js.map