import { Polygon } from '../geometry/primitives';
export interface GerberAdapter {
    exportGerber(polygon: Polygon, filename: string): Promise<string>;
    validateGerberExport(filename: string): Promise<boolean>;
}
export declare class GerberAdapterImpl implements GerberAdapter {
    exportGerber(polygon: Polygon, filename: string): Promise<string>;
    validateGerberExport(filename: string): Promise<boolean>;
}
//# sourceMappingURL=gerber.d.ts.map