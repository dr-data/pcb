import { Polygon } from '../geometry/primitives';
import { LcedaCliAdapter } from './lceda-cli';
export interface EditorAPIAdapter {
    createBoardOutline(polygon: Polygon, layerId: number): Promise<string>;
    readBoardOutline(layerId: number): Promise<Polygon>;
    validatePersistence(layerId: number): Promise<boolean>;
}
export declare class LcedaEditorAPIAdapter implements EditorAPIAdapter {
    private cliAdapter;
    constructor(cliAdapter: LcedaCliAdapter);
    createBoardOutline(polygon: Polygon, layerId: number): Promise<string>;
    readBoardOutline(layerId: number): Promise<Polygon>;
    validatePersistence(layerId: number): Promise<boolean>;
    private polygonToLcedaArray;
    private lcedaArrayToPolygon;
}
//# sourceMappingURL=editor-api-real.d.ts.map