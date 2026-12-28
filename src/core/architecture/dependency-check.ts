// Architecture dependency enforcement
// Enforce module boundaries and dependency rules
// Prevent architectural violations

import { readFileSync } from 'fs';
import { resolve } from 'path';

// Architecture rule
export interface ArchitectureRule {
  moduleName: string;
  allowedDependencies: string[];
  forbiddenDependencies: string[];
}

// Architecture check result
export interface ArchitectureCheckResult {
  violations: string[];
  passed: boolean;
}

// Architecture dependency checker
export class ArchitectureDependencyChecker {
  private rules: ArchitectureRule[];

  constructor(rules: ArchitectureRule[]) {
    this.rules = rules;
  }

  // Check dependencies against architecture rules
  checkDependencies(moduleName: string, dependencies: string[]): ArchitectureCheckResult {
    const rule = this.rules.find(r => r.moduleName === moduleName);
    if (!rule) {
      return {
        violations: [`No architecture rule for module ${moduleName}`],
        passed: false,
      };
    }

    const violations: string[] = [];

    // Check for forbidden dependencies
    for (const dep of dependencies) {
      if (rule.forbiddenDependencies.includes(dep)) {
        violations.push(`Forbidden dependency ${dep} in module ${moduleName}`);
      }
    }

    // Check for dependencies outside allowed list
    for (const dep of dependencies) {
      if (!rule.allowedDependencies.includes(dep)) {
        violations.push(`Dependency ${dep} outside allowed list in module ${moduleName}`);
      }
    }

    return {
      violations,
      passed: violations.length === 0,
    };
  }

  // Scan source files for dependency violations
  scanSourceFiles(srcDir: string): ArchitectureCheckResult {
    const violations: string[] = [];

    // Scan all source files for imports
    // Check imports against architecture rules

    // For now, this is a placeholder; real implementation would scan imports
    return {
      violations,
      passed: violations.length === 0,
    };
  }
}

// Default architecture rules
export const defaultArchitectureRules: ArchitectureRule[] = [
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
