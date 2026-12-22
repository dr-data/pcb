import { Polygon } from '../core/geometry/primitives';
import { GerberAdapter } from '../core/adapters/gerber';
export interface ExportCLIOptions {
    validateFirst: boolean;
    filename: string;
}
export declare function exportPCB(polygon: Polygon, adapter: GerberAdapter, options: ExportCLIOptions): Promise<string>;
//# sourceMappingURL=export.d.ts.map