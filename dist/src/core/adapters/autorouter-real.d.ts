import { Polygon } from '../geometry/primitives';
import { LcedaCliAdapter } from './lceda-cli';
export interface AutorouterAdapter {
    validateForRouting(polygon: Polygon): Promise<boolean>;
    startAutoRouting(polygon: Polygon, layerId: number): Promise<string>;
    pollJobStatus(jobId: string): Promise<string>;
}
export declare class LcedaAutorouterAdapter implements AutorouterAdapter {
    private cliAdapter;
    constructor(cliAdapter: LcedaCliAdapter);
    validateForRouting(polygon: Polygon): Promise<boolean>;
    startAutoRouting(polygon: Polygon, layerId: number): Promise<string>;
    pollJobStatus(jobId: string): Promise<string>;
    getJobLog(jobId: string): Promise<any>;
}
//# sourceMappingURL=autorouter-real.d.ts.map