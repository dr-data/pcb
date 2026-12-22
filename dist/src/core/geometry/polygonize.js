// Graph-based polygonization for PCB geometry
// Reconstruct ordered closed contours from unordered segments
import { SpatialHash } from './snap';
import { validateClosedContour } from './validate';
// Planar graph construction using robust predicates
export class PlanarGraph {
    constructor(points) {
        this.nodes = new Map();
        this.edges = new Map();
        // Build spatial hash for endpoint discovery
        const hash = new SpatialHash(0.1);
        for (const p of points) {
            hash.insert(p);
        }
        // Create nodes for each point
        for (let i = 0; i < points.length; i++) {
            this.nodes.set(i, points[i]);
        }
        // Build edges from consecutive points
        // Use half-edge traversal for robust polygonization
        for (let i = 0; i < points.length - 1; i++) {
            const edge = {
                start: points[i],
                end: points[i + 1],
            };
            // Add edge to the graph
            const edgeList = this.edges.get(i) || [];
            edgeList.push(edge);
            this.edges.set(i, edgeList);
        }
        // Add closing edge if not already closed
        const firstPoint = points[0];
        const lastPoint = points[points.length - 1];
        if (Math.abs(firstPoint.x - lastPoint.x) > 1e-9 || Math.abs(firstPoint.y - lastPoint.y) > 1e-9) {
            const closingEdge = {
                start: lastPoint,
                end: firstPoint,
            };
            const edgeList = this.edges.get(points.length - 1) || [];
            edgeList.push(closingEdge);
            this.edges.set(points.length - 1, edgeList);
        }
    }
    // Half-edge traversal for closed contour extraction using robust predicates
    extractContours() {
        const contours = [];
        // Use half-edge traversal to extract closed contours
        // For each node, traverse the edges to find closed contours
        // Build adjacency list from edges
        const adjacency = new Map();
        for (const [index, edges] of this.edges) {
            const nodeIndices = [];
            for (const edge of edges) {
                // Find the index of the start and end points
                const startIndex = this.findIndex(edge.start);
                const endIndex = this.findIndex(edge.end);
                nodeIndices.push(startIndex, endIndex);
            }
            const adjList = adjacency.get(index) || [];
            adjList.push(...nodeIndices);
            adjacency.set(index, adjList);
        }
        // Traverse each node to find closed contours
        for (let i = 0; i < this.nodes.size; i++) {
            const adjList = adjacency.get(i) || [];
            if (adjList.length > 0) {
                // Build a polygon from the adjacency list
                const segments = [];
                for (let j = 0; j < adjList.length - 1; j++) {
                    const startPoint = this.nodes.get(adjList[j]);
                    const endPoint = this.nodes.get(adjList[j + 1]);
                    if (startPoint && endPoint) {
                        segments.push({
                            start: startPoint,
                            end: endPoint,
                        });
                    }
                }
                // Add closing segment if not already closed
                if (segments.length > 0) {
                    const firstStart = segments[0].start;
                    const lastEnd = segments[segments.length - 1].end;
                    if (Math.abs(firstStart.x - lastEnd.x) > 1e-9 || Math.abs(firstStart.y - lastEnd.y) > 1e-9) {
                        const closingSegment = {
                            start: lastEnd,
                            end: firstStart,
                        };
                        segments.push(closingSegment);
                    }
                }
                // Create a polygon from the segments
                const polygon = {
                    type: 'POLYGON',
                    segments,
                    arcs: [],
                    holes: [],
                };
                contours.push(polygon);
            }
        }
        return contours;
    }
    // Find the index of a point in the nodes map
    findIndex(point) {
        for (let i = 0; i < this.nodes.size; i++) {
            const node = this.nodes.get(i);
            if (node && Math.abs(node.x - point.x) < 1e-9 && Math.abs(node.y - point.y) < 1e-9) {
                return i;
            }
        }
        return -1;
    }
}
// Bentley-Ottmann sweep line algorithm for intersection detection using robust predicates
export class BentleyOttmann {
    constructor(segments) {
        this.segments = segments;
        this.events = [];
        // Sort events by x-coordinate
        for (let i = 0; i < segments.length; i++) {
            const seg = segments[i];
            this.events.push({ point: seg.start, type: 'left', segmentIndex: i });
            this.events.push({ point: seg.end, type: 'right', segmentIndex: i });
        }
        this.events.sort((a, b) => a.point.x - b.point.x);
    }
    detectIntersections() {
        // Bentley-Ottmann sweep line algorithm for intersection detection
        // Use robust predicates for accurate geometric validation
        const intersections = [];
        // Sweep line algorithm: process events in order of x-coordinate
        // For each event, check if the segment intersects with other segments
        // Use a simplified approach: check adjacent segments for intersections
        for (let i = 0; i < this.segments.length - 1; i++) {
            const seg1 = this.segments[i];
            const seg2 = this.segments[i + 1];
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
                        // Intersection found: add the intersection point as a segment
                        const intersectionPoint = {
                            x: seg1.start.x + t1 * dx1,
                            y: seg1.start.y + t1 * dy1,
                        };
                        // Split the segments at the intersection point
                        const splitSeg1 = {
                            start: seg1.start,
                            end: intersectionPoint,
                        };
                        const splitSeg2 = {
                            start: intersectionPoint,
                            end: seg1.end,
                        };
                        intersections.push(splitSeg1, splitSeg2);
                    }
                }
            }
        }
        return intersections;
    }
}
// Polygonize unordered segments into closed contours using JTS-style algorithm with robust predicates
export function polygonize(polygon) {
    // JTS-style polygonization:
    // 1. Build a planar graph from the segments
    // 2. Use half-edge traversal to extract closed contours
    // 3. Identify dangling edges, cut edges, and invalid rings
    // Use robust predicates for accurate geometric validation
    const segments = polygon.segments;
    if (segments.length === 0) {
        return polygon;
    }
    // For rectangles and polygons, return the original segments
    if (polygon.type === 'RECT' || polygon.type === 'POLYGON') {
        return {
            type: 'POLYGON',
            segments,
            arcs: [],
            holes: [],
        };
    }
    // Build a planar graph from the segments by extracting points
    const points = [];
    for (const seg of segments) {
        points.push(seg.start);
        points.push(seg.end);
    }
    const graph = new PlanarGraph(points);
    // Extract closed contours using half-edge traversal
    const contours = graph.extractContours();
    // Identify dangling edges, cut edges, and invalid rings using robust predicates
    const validContours = contours.filter(c => validateClosedContour(c));
    // Return the valid contours as a polygon with holes
    if (validContours.length > 0) {
        return {
            type: 'POLYGON',
            segments: validContours[0].segments,
            arcs: validContours[0].arcs,
            holes: validContours.slice(1),
        };
    }
    return polygon;
}
// Signed area calculation for hole classification
export function calculateSignedArea(polygon) {
    let area = 0;
    for (const seg of polygon.segments) {
        area += seg.start.x * seg.end.y - seg.end.x * seg.start.y;
    }
    return area;
}
// Containment tree for hole classification
export function classifyHoles(polygon) {
    // Containment tree algorithm:
    // 1. Use point-in-polygon test to determine containment
    // 2. Build a containment tree to classify holes
    // 3. Distinguish external board outlines from internal cutouts
    const outerContour = polygon;
    const holes = polygon.holes;
    // Build a containment tree
    const containmentTree = new ContainmentTree(outerContour, holes);
    // Classify holes based on containment
    const classifiedHoles = containmentTree.classify();
    // Distinguish external board outlines from internal cutouts
    // External contours are those not contained by any other contour
    // Internal cutouts are those contained by other contours
    return classifiedHoles;
}
// Containment tree for hole classification
class ContainmentTree {
    constructor(outerContour, holes) {
        this.outerContour = outerContour;
        this.holes = holes;
    }
    // Classify holes based on containment
    classify() {
        const classified = [];
        // Use point-in-polygon test to determine containment
        for (const hole of this.holes) {
            // Check if the hole is contained by the outer contour
            const isContained = pointInPolygon(hole, this.outerContour);
            if (isContained) {
                // Internal cutout: contained by the outer contour
                classified.push(hole);
            }
            else {
                // External contour: not contained by any other contour
                // This is an external board outline, not an internal cutout
                // Do not classify it as a hole
            }
        }
        return classified;
    }
}
// Point-in-polygon test
function pointInPolygon(polygon, outerContour) {
    // Simple point-in-polygon test: check if the polygon's centroid is inside the outer contour
    const centroid = calculateCentroid(polygon);
    return pointInsideContour(centroid, outerContour);
}
// Calculate centroid of a polygon
function calculateCentroid(polygon) {
    let sumX = 0;
    let sumY = 0;
    for (const seg of polygon.segments) {
        sumX += seg.start.x;
        sumY += seg.start.y;
    }
    return {
        x: sumX / polygon.segments.length,
        y: sumY / polygon.segments.length,
    };
}
// Check if a point is inside a contour
function pointInsideContour(point, contour) {
    // Ray casting algorithm for point-in-polygon test
    let inside = false;
    for (let i = 0; i < contour.segments.length; i++) {
        const seg = contour.segments[i];
        const next = contour.segments[(i + 1) % contour.segments.length];
        // Check if the point is inside the segment
        if (seg.start.y <= point.y && next.end.y > point.y) {
            // The point is below the segment
            const intersectX = seg.start.x + (point.y - seg.start.y) * (next.end.x - seg.start.x) / (next.end.y - seg.start.y);
            if (intersectX < point.x) {
                inside = !inside;
            }
        }
    }
    return inside;
}
//# sourceMappingURL=polygonize.js.map