import { Polygon } from '../core/geometry/primitives';
import { AutorouterAdapter } from '../core/adapters/autorouter';
export interface RouteCLIOptions {
    validateFirst: boolean;
    optimization: string;
}
export declare function routePCB(polygon: Polygon, adapter: AutorouterAdapter, options: RouteCLIOptions): Promise<string>;
//# sourceMappingURL=route.d.ts.map