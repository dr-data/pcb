// Geometry serialization for PCB API and CLI
// Serialize polygon data to JSON and deserialize from JSON
// Serialize polygon to JSON
export function serializePolygon(polygon) {
    return JSON.stringify({
        type: polygon.type,
        segments: polygon.segments.map(seg => ({
            start: { x: seg.start.x, y: seg.start.y },
            end: { x: seg.end.x, y: seg.end.y },
        })),
        arcs: polygon.arcs.map(arc => ({
            center: { x: arc.center.x, y: arc.center.y },
            radius: arc.radius,
            startAngle: arc.startAngle,
            endAngle: arc.endAngle,
        })),
        holes: polygon.holes.map(hole => serializePolygon(hole)),
    });
}
// Deserialize polygon from JSON
export function deserializePolygon(json) {
    const data = JSON.parse(json);
    const segments = data.segments.map((seg) => ({
        start: { x: seg.start.x, y: seg.start.y },
        end: { x: seg.end.x, y: seg.end.y },
    }));
    const arcs = data.arcs.map((arc) => ({
        center: { x: arc.center.x, y: arc.center.y },
        radius: arc.radius,
        startAngle: arc.startAngle,
        endAngle: arc.endAngle,
    }));
    const holes = data.holes.map((hole) => deserializePolygon(hole));
    return {
        type: data.type,
        segments,
        arcs,
        holes,
    };
}
// Serialize board outline to JSON
export function serializeBoardOutline(outline) {
    return JSON.stringify({
        outerContour: serializePolygon(outline.outerContour),
        innerCutouts: outline.innerCutouts.map(cutout => serializePolygon(cutout)),
        layerId: outline.layerId,
        units: outline.units,
    });
}
// Deserialize board outline from JSON
export function deserializeBoardOutline(json) {
    const data = JSON.parse(json);
    const innerCutouts = data.innerCutouts.map((cutout) => deserializePolygon(cutout));
    return {
        outerContour: deserializePolygon(data.outerContour),
        innerCutouts,
        layerId: data.layerId,
        units: data.units,
    };
}
//# sourceMappingURL=serialize.js.map