export interface ArchitectureRule {
    moduleName: string;
    allowedDependencies: string[];
    forbiddenDependencies: string[];
}
export interface ArchitectureCheckResult {
    violations: string[];
    passed: boolean;
}
export declare class ArchitectureDependencyChecker {
    private rules;
    constructor(rules: ArchitectureRule[]);
    checkDependencies(moduleName: string, dependencies: string[]): ArchitectureCheckResult;
    scanSourceFiles(srcDir: string): ArchitectureCheckResult;
}
export declare const defaultArchitectureRules: ArchitectureRule[];
//# sourceMappingURL=dependency-check.d.ts.map