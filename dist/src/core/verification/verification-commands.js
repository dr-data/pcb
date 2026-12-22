// Verification Commands - Phase 5 and Phase 6 Implementation
// Provide separate commands for fast verification, transport verification, integration verification, E2E verification, full verification, and benchmark
import { spawn } from 'child_process';
// Verification command service
export class VerificationCommandService {
    constructor(cliPath, commandType) {
        this.cliPath = cliPath;
        this.commandType = commandType;
    }
    // Run fast verification
    async runFastVerification() {
        // Fast verification must not depend on repeated real CLI execution
        const result = spawn('npm', ['run', 'verify:fast'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
    // Run transport verification
    async runTransportVerification() {
        // Transport verification using actual execution results
        const result = spawn('npm', ['run', 'verify:transport'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
    // Run integration verification
    async runIntegrationVerification() {
        // Integration verification using real JLCPCB CLI
        const result = spawn('npm', ['run', 'verify:integration'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
    // Run E2E verification
    async runE2EVerification() {
        // E2E verification verifying complete workflow
        const result = spawn('npm', ['run', 'verify:e2e'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
    // Run full verification
    async runFullVerification() {
        // Full verification including real CLI integration and end to end evidence
        const result = spawn('npm', ['run', 'verify:full'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
    // Run benchmark
    async runBenchmark() {
        // Benchmark CLI performance
        const result = spawn('npm', ['run', 'benchmark:cli'], { shell: false });
        const exitCode = await new Promise((resolve) => {
            result.on('exit', (code) => {
                resolve(code ?? 0);
            });
        });
        return exitCode === 0;
    }
}
// Verification command checklist
export class VerificationCommandChecklist {
    constructor(cliPath, commandType) {
        this.verificationCommand = new VerificationCommandService(cliPath, commandType);
    }
    // Check verification command completion
    async checkVerificationCommandCompletion() {
        // Run all verification commands
        const fastVerification = await this.verificationCommand.runFastVerification();
        const transportVerification = await this.verificationCommand.runTransportVerification();
        const integrationVerification = await this.verificationCommand.runIntegrationVerification();
        const e2eVerification = await this.verificationCommand.runE2EVerification();
        const fullVerification = await this.verificationCommand.runFullVerification();
        const benchmark = await this.verificationCommand.runBenchmark();
        return fastVerification && transportVerification && integrationVerification && e2eVerification && fullVerification && benchmark;
    }
    // Run all verification commands
    async runAllVerificationCommands() {
        // Run all verification commands in sequence
        const fastVerification = await this.verificationCommand.runFastVerification();
        const transportVerification = await this.verificationCommand.runTransportVerification();
        const integrationVerification = await this.verificationCommand.runIntegrationVerification();
        const e2eVerification = await this.verificationCommand.runE2EVerification();
        const fullVerification = await this.verificationCommand.runFullVerification();
        const benchmark = await this.verificationCommand.runBenchmark();
        return fastVerification && transportVerification && integrationVerification && e2eVerification && fullVerification && benchmark;
    }
}
//# sourceMappingURL=verification-commands.js.map