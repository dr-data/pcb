// Endpoint snapping for PCB geometry
// Merge nearly coincident endpoints within a controlled manufacturing tolerance
// Spatial hashing for endpoint discovery
export class SpatialHash {
    constructor(cellSize) {
        this.cellSize = cellSize;
        this.cells = new Map();
    }
    hashKey(x, y) {
        const cx = Math.floor(x / this.cellSize);
        const cy = Math.floor(y / this.cellSize);
        return `${cx},${cy}`;
    }
    insert(point) {
        const key = this.hashKey(point.x, point.y);
        const cell = this.cells.get(key) || [];
        cell.push(point);
        this.cells.set(key, cell);
    }
    findNearby(point, tolerance) {
        const nearby = [];
        // Check the current cell and neighboring cells
        for (let dx = -1; dx <= 1; dx++) {
            for (let dy = -1; dy <= 1; dy++) {
                const cx = Math.floor((point.x + dx * this.cellSize) / this.cellSize);
                const cy = Math.floor((point.y + dy * this.cellSize) / this.cellSize);
                const key = `${cx},${cy}`;
                const cell = this.cells.get(key) || [];
                for (const p of cell) {
                    const dist = Math.sqrt((p.x - point.x) ** 2 + (p.y - point.y) ** 2);
                    if (dist <= tolerance) {
                        nearby.push(p);
                    }
                }
            }
        }
        return nearby;
    }
}
// Union Find for endpoint clustering
export class UnionFind {
    constructor(points) {
        this.parent = new Map();
        for (let i = 0; i < points.length; i++) {
            this.parent.set(i, i);
        }
    }
    find(i) {
        let current = i;
        while (this.parent.get(current) !== current) {
            const parent = this.parent.get(this.parent.get(current));
            if (parent !== undefined) {
                this.parent.set(current, parent);
                current = parent;
            }
            else {
                break;
            }
        }
        return current;
    }
    union(i, j) {
        const ri = this.find(i);
        const rj = this.find(j);
        if (ri !== rj) {
            this.parent.set(ri, rj);
        }
    }
    cluster(points, tolerance) {
        const hash = new SpatialHash(tolerance);
        for (const p of points) {
            hash.insert(p);
        }
        const uf = new UnionFind(points);
        const clusters = new Map();
        for (let i = 0; i < points.length; i++) {
            const nearby = hash.findNearby(points[i], tolerance);
            for (const p of nearby) {
                const index = points.indexOf(p);
                if (index !== -1) {
                    uf.union(i, index);
                }
            }
        }
        // Group points by their root
        for (let i = 0; i < points.length; i++) {
            const root = uf.find(i);
            const cluster = clusters.get(root) || [];
            cluster.push(points[i]);
            clusters.set(root, cluster);
        }
        return clusters;
    }
}
// Snap endpoints within tolerance
export function snapEndpoints(polygon, tolerance) {
    const points = [];
    for (const seg of polygon.segments) {
        points.push(seg.start);
        points.push(seg.end);
    }
    const clusters = new UnionFind(points).cluster(points, tolerance);
    // Replace each point with the centroid of its cluster
    const segments = [];
    for (const seg of polygon.segments) {
        const startCluster = clusters.get(points.indexOf(seg.start));
        const endCluster = clusters.get(points.indexOf(seg.end));
        const startCentroid = startCluster ? {
            x: startCluster.reduce((sum, p) => sum + p.x, 0) / startCluster.length,
            y: startCluster.reduce((sum, p) => sum + p.y, 0) / startCluster.length,
        } : seg.start;
        const endCentroid = endCluster ? {
            x: endCluster.reduce((sum, p) => sum + p.x, 0) / endCluster.length,
            y: endCluster.reduce((sum, p) => sum + p.y, 0) / endCluster.length,
        } : seg.end;
        segments.push({
            start: startCentroid,
            end: endCentroid,
        });
    }
    return {
        type: polygon.type,
        segments,
        arcs: polygon.arcs,
        holes: polygon.holes,
    };
}
//# sourceMappingURL=snap.js.map