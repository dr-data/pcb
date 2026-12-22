import { Polygon } from '../geometry/primitives';
export interface EditorAPIAdapter {
    createBoardOutline(polygon: Polygon, layerId: number): Promise<string>;
    readBoardOutline(layerId: number): Promise<Polygon>;
    validatePersistence(layerId: number): Promise<boolean>;
}
export declare class EditorAPIAdapterImpl implements EditorAPIAdapter {
    createBoardOutline(polygon: Polygon, layerId: number): Promise<string>;
    readBoardOutline(layerId: number): Promise<Polygon>;
    validatePersistence(layerId: number): Promise<boolean>;
}
//# sourceMappingURL=editor-api.d.ts.map