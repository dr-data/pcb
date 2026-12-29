"use strict";
// Architecture dependency enforcement
// Enforce module boundaries and dependency rules
// Prevent architectural violations
Object.defineProperty(exports, "__esModule", { value: true });
exports.defaultArchitectureRules = exports.ArchitectureDependencyChecker = void 0;
// Architecture dependency checker
var ArchitectureDependencyChecker = /** @class */ (function () {
    function ArchitectureDependencyChecker(rules) {
        this.rules = rules;
    }
    // Check dependencies against architecture rules
    ArchitectureDependencyChecker.prototype.checkDependencies = function (moduleName, dependencies) {
        var rule = this.rules.find(function (r) { return r.moduleName === moduleName; });
        if (!rule) {
            return {
                violations: ["No architecture rule for module ".concat(moduleName)],
                passed: false,
            };
        }
        var violations = [];
        // Check for forbidden dependencies
        for (var _i = 0, dependencies_1 = dependencies; _i < dependencies_1.length; _i++) {
            var dep = dependencies_1[_i];
            if (rule.forbiddenDependencies.includes(dep)) {
                violations.push("Forbidden dependency ".concat(dep, " in module ").concat(moduleName));
            }
        }
        // Check for dependencies outside allowed list
        for (var _a = 0, dependencies_2 = dependencies; _a < dependencies_2.length; _a++) {
            var dep = dependencies_2[_a];
            if (!rule.allowedDependencies.includes(dep)) {
                violations.push("Dependency ".concat(dep, " outside allowed list in module ").concat(moduleName));
            }
        }
        return {
            violations: violations,
            passed: violations.length === 0,
        };
    };
    // Scan source files for dependency violations
    ArchitectureDependencyChecker.prototype.scanSourceFiles = function (srcDir) {
        var violations = [];
        // Scan all source files for imports
        // Check imports against architecture rules
        // For now, this is a placeholder; real implementation would scan imports
        return {
            violations: violations,
            passed: violations.length === 0,
        };
    };
    return ArchitectureDependencyChecker;
}());
exports.ArchitectureDependencyChecker = ArchitectureDependencyChecker;
// Default architecture rules
exports.defaultArchitectureRules = [
    {
        moduleName: 'geometry',
        allowedDependencies: ['primitives', 'validate', 'repair', 'normalize', 'snap', 'serialize', 'offset', 'polygonize', 'coordinate'],
        forbiddenDependencies: ['canonical', 'transport', 'adapters'],
    },
    {
        moduleName: 'silkscreen',
        allowedDependencies: ['types', 'layout', 'jlcpcb', 'exportOptions', 'defaults', 'footprint'],
        forbiddenDependencies: ['geometry/canonical', 'validation/framework'],
    },
    {
        moduleName: 'transport',
        allowedDependencies: ['adapters/lceda-cli', 'crypto', 'child_process'],
        forbiddenDependencies: ['geometry/canonical', 'validation/framework'],
    },
    {
        moduleName: 'validation',
        allowedDependencies: ['geometry/validate', 'domain/model', 'geometry/primitives'],
        forbiddenDependencies: ['geometry/canonical', 'transport'],
    },
    {
        moduleName: 'adapters',
        allowedDependencies: ['transport', 'silkscreen', 'geometry', 'domain/model'],
        forbiddenDependencies: ['validation/framework'],
    },
];
