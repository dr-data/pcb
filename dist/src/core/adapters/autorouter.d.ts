import { Polygon } from '../geometry/primitives';
export interface AutorouterAdapter {
    validateForRouting(polygon: Polygon): Promise<boolean>;
    startAutoRouting(polygon: Polygon, layerId: number): Promise<string>;
    pollJobStatus(jobId: string): Promise<string>;
}
export declare class AutorouterAdapterImpl implements AutorouterAdapter {
    validateForRouting(polygon: Polygon): Promise<boolean>;
    startAutoRouting(polygon: Polygon, layerId: number): Promise<string>;
    pollJobStatus(jobId: string): Promise<string>;
}
//# sourceMappingURL=autorouter.d.ts.map