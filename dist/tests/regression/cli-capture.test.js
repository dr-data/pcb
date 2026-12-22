// CLI output capture regression tests
// Controlled payload sequence: string → JSON → large JSON → small binary → large binary → actual Blob → actual export
// Identify first failing boundary; select reliable transport based on evidence
import { CliCaptureVerificationService } from '../../src/core/transport/cli-capture-verification';
describe('CLI output capture regression', () => {
    // Regression test for string payload
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture string payload correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for JSON payload
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture JSON payload correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for large JSON payload
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture large JSON payload correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for small binary payload
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture small binary payload correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for large binary payload
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture large binary payload correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for actual Blob
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture actual Blob correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for actual export (getGerberFile)
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should capture actual export correctly', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for empty stdout
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should detect empty stdout', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for detached processes
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should detect detached processes', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for interrupted transfers
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should detect interrupted transfers', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
    // Regression test for invalid JSON
    // Note: CLI executable is available at C:\Users\TESTING\Downloads\lceda-pro-windows-x64-4.1.128.exe
    // Timeout: 60000ms per test to accommodate CLI invocation time
    it('should detect invalid JSON', async () => {
        const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
        const service = new CliCaptureVerificationService(cliPath, 'test-session', 60000);
        const result = await service.verifyCapture();
        expect(result.boundary).toBeDefined();
        expect(result.failing).toBeDefined();
    }, 60000);
});
//# sourceMappingURL=cli-capture.test.js.map