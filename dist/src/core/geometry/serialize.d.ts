import { Polygon } from './primitives';
export declare function serializePolygon(polygon: Polygon): string;
export declare function deserializePolygon(json: string): Polygon;
export declare function serializeBoardOutline(outline: {
    outerContour: Polygon;
    innerCutouts: Polygon[];
    layerId: number;
    units: 'mm' | 'mil';
}): string;
export declare function deserializeBoardOutline(json: string): {
    outerContour: Polygon;
    innerCutouts: Polygon[];
    layerId: number;
    units: 'mm' | 'mil';
};
//# sourceMappingURL=serialize.d.ts.map