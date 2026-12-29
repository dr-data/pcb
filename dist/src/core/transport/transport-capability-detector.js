// Transport Capability Detector
// Detects available transports for the CLI.
// Caches verified transport capabilities for each CLI version and operating environment.
import { spawn } from 'child_process';
// Transport capability detector
export class TransportCapabilityDetector {
    constructor(cliPath, timeoutMs = 60000) {
        this.cliPath = cliPath;
        this.timeoutMs = timeoutMs;
    }
    // Detect available transports
    async detect() {
        const capabilities = new Map();
        // Test native-process transport
        const nativeProcessCapability = await this.testNativeProcess();
        capabilities.set('native-process', nativeProcessCapability);
        // Test cmd transport
        const cmdCapability = await this.testCmd();
        capabilities.set('cmd', cmdCapability);
        // Test file-output transport
        const fileOutputCapability = await this.testFileOutput();
        capabilities.set('file-output', fileOutputCapability);
        // Test conpty transport
        const conptyCapability = await this.testConPTY();
        capabilities.set('conpty', conptyCapability);
        return capabilities;
    }
    // Test native-process transport
    async testNativeProcess() {
        // Spawn CLI with stdio:'pipe' to test stdout capture
        const child = spawn(this.cliPath, ['--help'], { stdio: 'pipe', shell: false });
        let stdout = '';
        let stderr = '';
        let exitCode = null;
        child.stdout.on('data', (data) => {
            stdout += data.toString();
        });
        child.stderr.on('data', (data) => {
            stderr += data.toString();
        });
        return new Promise((resolve) => {
            child.on('close', (code) => {
                exitCode = code;
                // Check stdout capture capability
                const stdoutCapture = stdout.length > 0;
                const stderrCapture = stderr.length > 0;
                resolve({
                    type: 'native-process',
                    available: code === 0,
                    stdoutCapture,
                    stderrCapture,
                    binarySupport: false, // CLI doesn't support binary output via native process
                    largeOutputSupport: stdout.length > 10000,
                });
            });
            // Handle timeout
            setTimeout(() => {
                child.kill();
                resolve({
                    type: 'native-process',
                    available: false,
                    stdoutCapture: false,
                    stderrCapture: false,
                    binarySupport: false,
                    largeOutputSupport: false,
                });
            }, this.timeoutMs);
        });
    }
    // Test cmd transport
    async testCmd() {
        // Spawn cmd.exe /c to test stdout capture
        const child = spawn('cmd.exe', ['/c', `${this.cliPath} --help`], { stdio: 'pipe', shell: false });
        let stdout = '';
        let stderr = '';
        let exitCode = null;
        child.stdout.on('data', (data) => {
            stdout += data.toString();
        });
        child.stderr.on('data', (data) => {
            stderr += data.toString();
        });
        return new Promise((resolve) => {
            child.on('close', (code) => {
                exitCode = code;
                // Check stdout capture capability
                const stdoutCapture = stdout.length > 0;
                const stderrCapture = stderr.length > 0;
                resolve({
                    type: 'cmd',
                    available: code === 0 || code === 1,
                    stdoutCapture,
                    stderrCapture,
                    binarySupport: false,
                    largeOutputSupport: stdout.length > 10000,
                });
            });
            // Handle timeout
            setTimeout(() => {
                child.kill();
                resolve({
                    type: 'cmd',
                    available: false,
                    stdoutCapture: false,
                    stderrCapture: false,
                    binarySupport: false,
                    largeOutputSupport: false,
                });
            }, this.timeoutMs);
        });
    }
    // Test file-output transport
    async testFileOutput() {
        // Use Start-Process -Wait -RedirectStandardOutput to test file output
        const outputFile = 'C:\\Users\\TESTING\\pcb\\cli_help_out.txt';
        const child = spawn('powershell.exe', [
            '-Command',
            `Start-Process -Wait -NoNewWindow -RedirectStandardOutput '${outputFile}' -RedirectStandardError '${outputFile}.err' -FilePath '${this.cliPath}' -ArgumentList '--help'`
        ], { stdio: 'pipe', shell: false });
        let stdout = '';
        let stderr = '';
        let exitCode = null;
        child.stdout.on('data', (data) => {
            stdout += data.toString();
        });
        child.stderr.on('data', (data) => {
            stderr += data.toString();
        });
        return new Promise((resolve) => {
            child.on('close', (code) => {
                exitCode = code;
                // Read output file
                const { readFileSync } = require('fs');
                let fileContent = '';
                try {
                    fileContent = readFileSync(outputFile, 'utf8');
                }
                catch (e) {
                    fileContent = '';
                }
                // Check file output capability
                const stdoutCapture = fileContent.length > 0;
                resolve({
                    type: 'file-output',
                    available: code === 0,
                    stdoutCapture,
                    stderrCapture: false,
                    binarySupport: false,
                    largeOutputSupport: fileContent.length > 10000,
                });
            });
            // Handle timeout
            setTimeout(() => {
                child.kill();
                resolve({
                    type: 'file-output',
                    available: false,
                    stdoutCapture: false,
                    stderrCapture: false,
                    binarySupport: false,
                    largeOutputSupport: false,
                });
            }, this.timeoutMs);
        });
    }
    // Test conpty transport
    async testConPTY() {
        // Use PowerShell pipe approach with Out-String to test conpty
        const child = spawn('powershell.exe', [
            '-Command',
            `${this.cliPath} --help | Out-String`
        ], { stdio: 'pipe', shell: false });
        let stdout = '';
        let stderr = '';
        let exitCode = null;
        child.stdout.on('data', (data) => {
            stdout += data.toString();
        });
        child.stderr.on('data', (data) => {
            stderr += data.toString();
        });
        return new Promise((resolve) => {
            child.on('close', (code) => {
                exitCode = code;
                // Check stdout capture capability
                const stdoutCapture = stdout.length > 0;
                const stderrCapture = stderr.length > 0;
                resolve({
                    type: 'conpty',
                    available: code === 0 || code === 1,
                    stdoutCapture,
                    stderrCapture,
                    binarySupport: false,
                    largeOutputSupport: stdout.length > 10000,
                });
            });
            // Handle timeout
            setTimeout(() => {
                child.kill();
                resolve({
                    type: 'conpty',
                    available: false,
                    stdoutCapture: false,
                    stderrCapture: false,
                    binarySupport: false,
                    largeOutputSupport: false,
                });
            }, this.timeoutMs);
        });
    }
}
//# sourceMappingURL=transport-capability-detector.js.map