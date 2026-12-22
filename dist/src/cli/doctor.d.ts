import { EditorAPIAdapter } from '../core/adapters/editor-api';
import { AutorouterAdapter } from '../core/adapters/autorouter';
import { GerberAdapter } from '../core/adapters/gerber';
export interface DoctorOptions {
    full: boolean;
}
export declare function diagnosePCB(editorAdapter: EditorAPIAdapter, autorouterAdapter: AutorouterAdapter, gerberAdapter: GerberAdapter, options: DoctorOptions): Record<string, any>;
//# sourceMappingURL=doctor.d.ts.map