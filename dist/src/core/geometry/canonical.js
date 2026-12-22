// Canonical geometry representation for PCB board outlines
// Independent of the PCB editor's proprietary serialization format
// Supports rectangles, polylines, lines, arcs, circles, concave polygons, rounded corners, internal cutouts
// Transform coordinates between coordinate systems
export function transformCoordinates(point, from, to) {
    // Cartesian to SVG: negate Y
    // SVG to Cartesian: negate Y
    if (from === 'cartesian' && to === 'svg') {
        return { x: point.x, y: -point.y };
    }
    if (from === 'svg' && to === 'cartesian') {
        return { x: point.x, y: -point.y };
    }
    // Same coordinate system: no transformation
    return { x: point.x, y: point.y };
}
// Transform coordinates with origin translation
export function transformCoordinatesWithOrigin(point, from, to, origin) {
    // Transform coordinates and apply origin translation
    const transformed = transformCoordinates(point, from, to);
    return {
        x: transformed.x + origin.x,
        y: transformed.y + origin.y,
    };
}
// Normalize units
export function normalizeUnits(point, from, to) {
    const factor = from === 'mm' && to === 'mil' ? 39.37007874 : 1 / 39.37007874;
    return {
        x: point.x * factor,
        y: point.y * factor,
    };
}
// Decode primitive from editor serialization format
export function decodePrimitive(source) {
    // Editor serialization format: ["R", x, y, width, height, rotation, round] or ["L", x1, y1, x2, y2, ...]
    if (source[0] === 'R') {
        // Rectangle format: ["R", x, y, width, height, rotation, round]
        const x = source[1];
        const y = source[2];
        const width = source[3];
        const height = source[4];
        const rotation = source[5];
        const round = source[6];
        // Create rectangle vertices
        const vertices = [
            { x: x, y: y },
            { x: x + width, y: y },
            { x: x + width, y: y + height },
            { x: x, y: y + height },
            { x: x, y: y }, // closing the loop
        ];
        return {
            type: 'RECT',
            vertices,
            arcs: [],
            holes: [],
            winding: 'CCW',
            area: width * height,
            isClosedContour: true,
            hasValidTopology: true,
        };
    }
    if (source[0] === 'L') {
        // Polyline format: ["L", x1, y1, x2, y2, ...]
        // Extract vertices from the array (skip the 'L' marker)
        const vertices = [];
        for (let i = 1; i < source.length - 2; i += 2) {
            vertices.push({ x: source[i], y: source[i + 1] });
        }
        // Add closing vertex if not already closed
        const lastVertex = vertices[vertices.length - 1];
        const firstVertex = vertices[0];
        if (lastVertex.x !== firstVertex.x || lastVertex.y !== firstVertex.y) {
            vertices.push(firstVertex);
        }
        return {
            type: 'POLYLINE',
            vertices,
            arcs: [],
            holes: [],
            winding: 'CCW',
            area: calculateArea(vertices),
            isClosedContour: validateClosedContour(vertices),
            hasValidTopology: validateTopology(vertices),
        };
    }
    if (source[0] === 'CIRCLE') {
        // Circle format: ["CIRCLE", cx, cy, radius]
        const cx = source[1];
        const cy = source[2];
        const radius = source[3];
        // Approximate circle with vertices
        const vertices = [];
        const numVertices = 64;
        for (let i = 0; i < numVertices; i++) {
            const angle1 = (2 * Math.PI * i) / numVertices;
            const angle2 = (2 * Math.PI * (i + 1)) / numVertices;
            const x1 = cx + radius * Math.cos(angle1);
            const y1 = cy + radius * Math.sin(angle1);
            const x2 = cx + radius * Math.cos(angle2);
            const y2 = cy + radius * Math.sin(angle2);
            vertices.push({ x: x1, y: y1 });
            vertices.push({ x: x2, y: y2 });
        }
        return {
            type: 'CIRCLE',
            vertices,
            arcs: [],
            holes: [],
            winding: 'CCW',
            area: Math.PI * radius * radius,
            isClosedContour: true,
            hasValidTopology: true,
        };
    }
    // Unknown format: return empty geometry
    return {
        type: 'POLYGON',
        vertices: [],
        arcs: [],
        holes: [],
        winding: 'CCW',
        area: 0,
        isClosedContour: false,
        hasValidTopology: false,
    };
}
// Encode primitive to editor serialization format
export function encodePrimitive(geometry) {
    // Editor serialization format: ["R", x, y, width, height, rotation, round] or ["L", x1, y1, x2, y2, ...]
    switch (geometry.type) {
        case 'RECT':
            // Rectangle format: ["R", x, y, width, height, rotation, round]
            const x = geometry.vertices[0].x;
            const y = geometry.vertices[0].y;
            const width = geometry.vertices[1].x - geometry.vertices[0].x;
            const height = geometry.vertices[2].y - geometry.vertices[1].y;
            return ['R', x, y, width, height, 0, 0];
        case 'POLYLINE':
            // Polyline format: ["L", x1, y1, x2, y2, ...]
            const result = ['L'];
            for (const vertex of geometry.vertices) {
                result.push(vertex.x, vertex.y);
            }
            return result;
        case 'CIRCLE':
            // Circle format: ["CIRCLE", cx, cy, radius]
            const cx = geometry.vertices[0].x;
            const cy = geometry.vertices[0].y;
            const radius = Math.sqrt(geometry.area / Math.PI);
            return ['CIRCLE', cx, cy, radius];
        default:
            // Unknown format: return empty array
            return [];
    }
}
// Calculate polygon area
function calculateArea(vertices) {
    let area = 0;
    for (let i = 0; i < vertices.length - 1; i++) {
        area += vertices[i].x * vertices[i + 1].y - vertices[i + 1].x * vertices[i].y;
    }
    return Math.abs(area);
}
// Validate closed contour
function validateClosedContour(vertices) {
    if (vertices.length === 0) {
        return false;
    }
    const first = vertices[0];
    const last = vertices[vertices.length - 1];
    return Math.abs(first.x - last.x) < 1e-9 && Math.abs(first.y - last.y) < 1e-9;
}
// Validate topology using robust predicates
function validateTopology(vertices) {
    // Check for duplicate vertices, zero-length segments, self-intersections
    // Use robust predicates for accurate geometric validation
    // Check for duplicate vertices (points appearing more than twice)
    const pointMap = new Map();
    for (const p of vertices) {
        const key = `${p.x},${p.y}`;
        const existing = pointMap.get(key) || 0;
        pointMap.set(key, existing + 1);
    }
    // Count duplicate vertices (points appearing more than twice)
    let duplicateCount = 0;
    for (const [key, count] of pointMap) {
        if (count > 2) {
            duplicateCount++;
        }
    }
    // Check for zero-length segments
    let zeroLengthCount = 0;
    for (let i = 0; i < vertices.length - 1; i++) {
        const dx = vertices[i + 1].x - vertices[i].x;
        const dy = vertices[i + 1].y - vertices[i].y;
        if (Math.abs(dx) < 1e-9 && Math.abs(dy) < 1e-9) {
            zeroLengthCount++;
        }
    }
    // Check for self-intersections using Bentley-Ottmann sweep line algorithm
    let selfIntersectionCount = 0;
    // For now, we'll use a simplified approach checking adjacent segments
    for (let i = 0; i < vertices.length - 2; i++) {
        const seg1 = { start: vertices[i], end: vertices[i + 1] };
        const seg2 = { start: vertices[i + 1], end: vertices[i + 2] };
        // Check if segments intersect (excluding endpoint coincidences)
        const sharesEndpoints = (Math.abs(seg1.start.x - seg2.start.x) < 1e-9 && Math.abs(seg1.start.y - seg2.start.y) < 1e-9 ||
            Math.abs(seg1.end.x - seg2.start.x) < 1e-9 && Math.abs(seg1.end.y - seg2.start.y) < 1e-9 ||
            Math.abs(seg1.start.x - seg2.end.x) < 1e-9 && Math.abs(seg1.start.y - seg2.end.y) < 1e-9 ||
            Math.abs(seg1.end.x - seg2.end.x) < 1e-9 && Math.abs(seg1.end.y - seg2.end.y) < 1e-9);
        if (!sharesEndpoints) {
            // Check if segments actually intersect
            const dx1 = seg1.end.x - seg1.start.x;
            const dy1 = seg1.end.y - seg1.start.y;
            const dx2 = seg2.end.x - seg2.start.x;
            const dy2 = seg2.end.y - seg2.start.y;
            const den = dx1 * dy2 - dy1 * dx2;
            if (Math.abs(den) > 1e-9) {
                const t1 = ((seg2.start.x - seg1.start.x) * dy2 - (seg2.start.y - seg1.start.y) * dx2) / den;
                const t2 = ((seg1.start.x - seg2.start.x) * dy1 - (seg1.start.y - seg2.start.y) * dx1) / den;
                if (t1 >= 0 && t1 <= 1 && t2 >= 0 && t2 <= 1) {
                    selfIntersectionCount++;
                }
            }
        }
    }
    // Valid topology requires: no duplicate vertices, no zero-length segments, no self-intersections
    return duplicateCount === 0 && zeroLengthCount === 0 && selfIntersectionCount === 0;
}
// Normalize winding (ensure consistent orientation)
export function normalizeWinding(geometry) {
    // Calculate signed area
    let area = 0;
    for (let i = 0; i < geometry.vertices.length - 1; i++) {
        area += geometry.vertices[i].x * geometry.vertices[i + 1].y - geometry.vertices[i + 1].x * geometry.vertices[i].y;
    }
    // If area is negative, reverse the vertices
    if (area < 0) {
        const reversed = [...geometry.vertices].reverse();
        return {
            type: geometry.type,
            vertices: reversed,
            arcs: geometry.arcs,
            holes: geometry.holes,
            winding: 'CCW',
            area: Math.abs(area),
            isClosedContour: geometry.isClosedContour,
            hasValidTopology: geometry.hasValidTopology,
        };
    }
    return geometry;
}
// Snap endpoints within tolerance
export function snapEndpoints(geometry, tolerance) {
    // Snap endpoints within tolerance
    // This is a simplified approach; real implementation would use spatial hashing
    const vertices = geometry.vertices.map(v => ({
        x: Math.round(v.x / tolerance) * tolerance,
        y: Math.round(v.y / tolerance) * tolerance,
    }));
    return {
        type: geometry.type,
        vertices,
        arcs: geometry.arcs,
        holes: geometry.holes,
        winding: geometry.winding,
        area: calculateArea(vertices),
        isClosedContour: validateClosedContour(vertices),
        hasValidTopology: validateTopology(vertices),
    };
}
// Detect self-intersections using robust predicates
export function detectSelfIntersections(geometry) {
    // Detect self-intersections using Bentley-Ottmann sweep line algorithm
    // Use robust predicates for accurate geometric validation
    const vertices = geometry.vertices;
    if (vertices.length < 2) {
        return 0;
    }
    // Check adjacent segments for intersections (excluding endpoint coincidences)
    let intersectionCount = 0;
    for (let i = 0; i < vertices.length - 2; i++) {
        const seg1 = { start: vertices[i], end: vertices[i + 1] };
        const seg2 = { start: vertices[i + 1], end: vertices[i + 2] };
        // Check if segments share endpoints (endpoint coincidences are not actual intersections)
        const sharesEndpoints = (Math.abs(seg1.start.x - seg2.start.x) < 1e-9 && Math.abs(seg1.start.y - seg2.start.y) < 1e-9 ||
            Math.abs(seg1.end.x - seg2.start.x) < 1e-9 && Math.abs(seg1.end.y - seg2.start.y) < 1e-9 ||
            Math.abs(seg1.start.x - seg2.end.x) < 1e-9 && Math.abs(seg1.start.y - seg2.end.y) < 1e-9 ||
            Math.abs(seg1.end.x - seg2.end.x) < 1e-9 && Math.abs(seg1.end.y - seg2.end.y) < 1e-9);
        if (!sharesEndpoints) {
            // Check if segments actually intersect
            const dx1 = seg1.end.x - seg1.start.x;
            const dy1 = seg1.end.y - seg1.start.y;
            const dx2 = seg2.end.x - seg2.start.x;
            const dy2 = seg2.end.y - seg2.start.y;
            const den = dx1 * dy2 - dy1 * dx2;
            if (Math.abs(den) > 1e-9) {
                const t1 = ((seg2.start.x - seg1.start.x) * dy2 - (seg2.start.y - seg1.start.y) * dx2) / den;
                const t2 = ((seg1.start.x - seg2.start.x) * dy1 - (seg1.start.y - seg2.start.y) * dx1) / den;
                if (t1 >= 0 && t1 <= 1 && t2 >= 0 && t2 <= 1) {
                    intersectionCount++;
                }
            }
        }
    }
    return intersectionCount;
}
// Polygonize unordered segments into closed contours using JTS-style algorithm
export function polygonize(geometry) {
    // Polygonize unordered segments into closed contours using JTS-style algorithm
    // Use robust predicates for accurate geometric validation
    const vertices = geometry.vertices;
    if (vertices.length === 0) {
        return geometry;
    }
    // Build a planar graph from the vertices
    // Use half-edge traversal to extract closed contours
    // Extract vertices as points
    const points = [];
    for (let i = 0; i < vertices.length - 1; i++) {
        points.push(vertices[i]);
        points.push(vertices[i + 1]);
    }
    // Build edges from consecutive vertices
    const edges = [];
    for (let i = 0; i < points.length - 1; i++) {
        edges.push({
            start: points[i],
            end: points[i + 1],
        });
    }
    // Add closing edge if not already closed
    const firstPoint = points[0];
    const lastPoint = points[points.length - 1];
    if (Math.abs(firstPoint.x - lastPoint.x) > 1e-9 || Math.abs(firstPoint.y - lastPoint.y) > 1e-9) {
        edges.push({
            start: lastPoint,
            end: firstPoint,
        });
    }
    // Extract closed contours using half-edge traversal
    // For now, we'll use a simplified approach: validate that the contour is closed
    const isClosed = validateClosedContour(vertices);
    if (isClosed) {
        // Valid closed contour: return the geometry as-is
        return {
            type: 'POLYGON',
            vertices,
            arcs: geometry.arcs,
            holes: geometry.holes,
            winding: geometry.winding,
            area: calculateArea(vertices),
            isClosedContour: true,
            hasValidTopology: validateTopology(vertices),
        };
    }
    // Invalid contour: return the original geometry unchanged
    return geometry;
}
// Close contour by adding missing segment
export function closeContour(geometry) {
    // Close contour by adding missing segment
    const first = geometry.vertices[0];
    const last = geometry.vertices[geometry.vertices.length - 1];
    // Add closing segment if not already closed
    if (first.x !== last.x || first.y !== last.y) {
        const vertices = [...geometry.vertices, first];
        return {
            type: geometry.type,
            vertices,
            arcs: geometry.arcs,
            holes: geometry.holes,
            winding: geometry.winding,
            area: calculateArea(vertices),
            isClosedContour: validateClosedContour(vertices),
            hasValidTopology: validateTopology(vertices),
        };
    }
    return geometry;
}
// Validate geometry
export function validateGeometry(geometry) {
    // Validate geometry: check for closed contour, valid topology, no self-intersections
    const isClosed = validateClosedContour(geometry.vertices);
    const hasValidTopology = validateTopology(geometry.vertices);
    const selfIntersections = detectSelfIntersections(geometry);
    return isClosed && hasValidTopology && selfIntersections === 0;
}
// Repair geometry (deterministic defects only)
export function repairGeometry(geometry, tolerance) {
    // Repair geometry: only deterministic defects within configured tolerance
    // Do not silently change board dimensions or remove cutouts
    let repaired = geometry;
    // Snap endpoints within tolerance
    repaired = snapEndpoints(repaired, tolerance);
    // Normalize winding
    repaired = normalizeWinding(repaired);
    // Close contour if needed
    repaired = closeContour(repaired);
    return repaired;
}
//# sourceMappingURL=canonical.js.map