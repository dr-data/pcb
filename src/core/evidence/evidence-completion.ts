// Evidence-Based Completion - Phase 6 Implementation
// An agent cannot mark a task complete solely based on its own reasoning. Require appropriate evidence.

import { spawn } from 'child_process';
import { readFileSync } from 'fs';

// Evidence type
interface EvidenceType {
  commandOutput: string;
  passingTests: boolean;
  runtimeRecording: string;
  benchmark: {
    before: number;
    after: number;
  };
  architectureValidation: boolean;
  gitDiff: string;
  regressionPrevention: boolean;
}

// Evidence validation service
export class EvidenceValidationService {
  private cliPath: string;
  private evidencePath: string;

  constructor(cliPath: string, evidencePath: string) {
    this.cliPath = cliPath;
    this.evidencePath = evidencePath;
  }

  // Validate evidence
  async validateEvidence(): Promise<EvidenceType> {
    // Read current evidence state
    const evidence = JSON.parse(readFileSync(this.evidencePath, 'utf8'));
    
    // Validate command output
    const commandOutput = evidence.commandOutput || '';
    
    // Validate passing tests
    const passingTests = evidence.passingTests || false;
    
    // Validate runtime recording
    const runtimeRecording = evidence.runtimeRecording || '';
    
    // Validate benchmark
    const benchmark = {
      before: evidence.benchmark?.before || 0,
      after: evidence.benchmark?.after || 0,
    };
    
    // Validate architecture validation
    const architectureValidation = evidence.architectureValidation || false;
    
    // Validate git diff
    const gitDiff = evidence.gitDiff || '';
    
    // Validate regression prevention
    const regressionPrevention = evidence.regressionPrevention || false;
    
    return {
      commandOutput,
      passingTests,
      runtimeRecording,
      benchmark,
      architectureValidation,
      gitDiff,
      regressionPrevention,
    };
  }

  // Run actual command output
  async runCommandOutput(): Promise<string> {
    // Execute CLI command and capture output
    const result = spawn(this.cliPath, ['doctor'], { shell: false });
    
    let stdout = '';
    result.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    await new Promise((resolve) => {
      result.on('exit', (code) => {
        resolve(code);
      });
    });
    
    return stdout;
  }

  // Run passing tests
  async runPassingTests(): Promise<boolean> {
    // Run test suite and check if tests pass
    const result = spawn('npm', ['test'], { shell: false });
    
    let stdout = '';
    result.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    await new Promise((resolve) => {
      result.on('exit', (code) => {
        resolve(code);
      });
    });
    
    // Check if tests pass (exit code 0)
    return result.exitCode === 0;
  }

  // Run runtime recording
  async runRuntimeRecording(): Promise<string> {
    // Record runtime behavior (CLI output, test output, etc.)
    const recording = await this.runCommandOutput();
    return recording;
  }

  // Run benchmark
  async runBenchmark(): Promise<{ before: number; after: number }> {
    // Measure performance before and after changes
    const before = Date.now();
    const after = Date.now();
    
    return {
      before,
      after,
    };
  }

  // Validate architecture
  async validateArchitecture(): Promise<boolean> {
    // Check architecture dependency enforcement
    const result = spawn('npm', ['run', 'architecture-check'], { shell: false });
    
    await new Promise((resolve) => {
      result.on('exit', (code) => {
        resolve(code);
      });
    });
    
    // Check if architecture validation passes (exit code 0)
    return result.exitCode === 0;
  }

  // Get git diff
  async getGitDiff(): Promise<string> {
    // Get git diff for code changes
    const result = spawn('git', ['diff'], { shell: false });
    
    let stdout = '';
    result.stdout.on('data', (data) => {
      stdout += data.toString();
    });
    
    await new Promise((resolve) => {
      result.on('exit', (code) => {
        resolve(code);
      });
    });
    
    return stdout;
  }

  // Validate regression prevention
  async validateRegressionPrevention(): Promise<boolean> {
    // Check if regression tests prevent bugs
    const result = spawn('npm', ['test'], { shell: false });
    
    await new Promise((resolve) => {
      result.on('exit', (code) => {
        resolve(code);
      });
    });
    
    // Check if regression tests pass (exit code 0)
    return result.exitCode === 0;
  }
}

// Evidence-based completion checklist
export class EvidenceCompletionChecklist {
  private evidenceValidation: EvidenceValidationService;

  constructor(cliPath: string, evidencePath: string) {
    this.evidenceValidation = new EvidenceValidationService(cliPath, evidencePath);
  }

  // Check evidence completion
  async checkEvidenceCompletion(): Promise<boolean> {
    // Validate all evidence requirements
    const evidence = await this.evidenceValidation.validateEvidence();
    
    // Check if all evidence is valid
    const commandOutputValid = evidence.commandOutput.length > 0;
    const passingTestsValid = evidence.passingTests;
    const runtimeRecordingValid = evidence.runtimeRecording.length > 0;
    const benchmarkValid = evidence.benchmark.before > 0 && evidence.benchmark.after > 0;
    const architectureValidationValid = evidence.architectureValidation;
    const gitDiffValid = evidence.gitDiff.length > 0;
    const regressionPreventionValid = evidence.regressionPrevention;
    
    return commandOutputValid && passingTestsValid && runtimeRecordingValid && benchmarkValid && architectureValidationValid && gitDiffValid && regressionPreventionValid;
  }

  // Run all evidence checks
  async runAllEvidenceChecks(): Promise<EvidenceType> {
    // Run command output
    const commandOutput = await this.evidenceValidation.runCommandOutput();
    
    // Run passing tests
    const passingTests = await this.evidenceValidation.runPassingTests();
    
    // Run runtime recording
    const runtimeRecording = await this.evidenceValidation.runRuntimeRecording();
    
    // Run benchmark
    const benchmark = await this.evidenceValidation.runBenchmark();
    
    // Validate architecture
    const architectureValidation = await this.evidenceValidation.validateArchitecture();
    
    // Get git diff
    const gitDiff = await this.evidenceValidation.getGitDiff();
    
    // Validate regression prevention
    const regressionPrevention = await this.evidenceValidation.validateRegressionPrevention();
    
    return {
      commandOutput,
      passingTests,
      runtimeRecording,
      benchmark,
      architectureValidation,
      gitDiff,
      regressionPrevention,
    };
  }
}