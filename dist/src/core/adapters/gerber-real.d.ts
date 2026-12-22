import { Polygon } from '../geometry/primitives';
import { LcedaCliAdapter } from './lceda-cli';
export interface GerberAdapter {
    exportGerber(polygon: Polygon, filename: string): Promise<string>;
    validateGerberExport(filename: string): Promise<boolean>;
}
export declare class LcedaGerberAdapter implements GerberAdapter {
    private cliAdapter;
    constructor(cliAdapter: LcedaCliAdapter);
    exportGerber(polygon: Polygon, filename: string): Promise<string>;
    validateGerberExport(filename: string): Promise<boolean>;
    exportNetlist(filename: string): Promise<string>;
}
//# sourceMappingURL=gerber-real.d.ts.map