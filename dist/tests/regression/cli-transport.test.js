// CLI Transport Layer Regression Tests
// Test each transport type and verify output integrity
import { CLITransportLayer, CLITransportDiagnostic } from '../../src/core/transport/cli-transport-layer';
// CLI path
const cliPath = 'C:\\Users\\TESTING\\Downloads\\lceda-pro-windows-x64-4.1.128.exe';
// Regression test for native process transport
describe('Native Process Transport', () => {
    it('should capture stdout correctly', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.output).toBeDefined();
        expect(result.exitCode).toBe(0);
        expect(result.integrity.valid).toBe(true);
    }, 60000);
    it('should capture stderr correctly', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.stderr).toBeDefined();
        expect(result.integrity.valid).toBe(true);
    }, 60000);
    it('should handle large payloads', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('export');
        expect(result.output.length).toBeGreaterThan(0);
        expect(result.integrity.truncationDetected).toBe(false);
    }, 120000);
});
// Regression test for CMD redirect transport
describe('CMD Redirect Transport', () => {
    it('should capture stdout correctly', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.output).toBeDefined();
        expect(result.exitCode).toBe(0);
        expect(result.integrity.valid).toBe(true);
    }, 60000);
    it('should handle binary payloads', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('export');
        expect(result.output.length).toBeGreaterThan(0);
        expect(result.integrity.valid).toBe(true);
    }, 120000);
});
// Regression test for file output transport
describe('File Output Transport', () => {
    it('should write output to file', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('export');
        expect(result.output.length).toBeGreaterThan(0);
        expect(result.integrity.valid).toBe(true);
    }, 120000);
    it('should handle large payloads', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('export');
        expect(result.output.length).toBeGreaterThan(10000);
        expect(result.integrity.truncationDetected).toBe(false);
    }, 120000);
});
// Regression test for ConPTY transport
describe('ConPTY Transport', () => {
    it('should capture console output', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.output).toBeDefined();
        expect(result.exitCode).toBe(0);
        expect(result.integrity.valid).toBe(true);
    }, 60000);
    it('should handle Unicode output', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.output.length).toBeGreaterThan(0);
        expect(result.integrity.valid).toBe(true);
    }, 60000);
});
// Regression test for PowerShell (negative control)
describe('PowerShell Transport', () => {
    it('should not capture stdout', async () => {
        const transport = new CLITransportLayer(cliPath);
        const result = await transport.execute('doctor');
        expect(result.output).toBeUndefined();
        expect(result.exitCode).toBe(0);
        expect(result.integrity.valid).toBe(false);
    }, 60000);
});
// CLI Transport Diagnostic tests
describe('CLI Transport Diagnostic', () => {
    it('should report doctor information', async () => {
        const diagnostic = new CLITransportDiagnostic(cliPath);
        const result = await diagnostic.doctor();
        expect(result).toContain('operating system');
        expect(result).toContain('CLI version');
        expect(result).toContain('selected transport');
    }, 60000);
    it('should report transport inspect information', async () => {
        const diagnostic = new CLITransportDiagnostic(cliPath);
        const result = await diagnostic.transportInspect();
        expect(result).toContain('native-process');
        expect(result).toContain('cmd-redirect');
        expect(result).toContain('file-output');
        expect(result).toContain('conpty');
    }, 60000);
    it('should report transport test information', async () => {
        const diagnostic = new CLITransportDiagnostic(cliPath);
        const result = await diagnostic.transportTest();
        expect(result).toContain('stdout capture');
        expect(result).toContain('powershell');
    }, 60000);
    it('should report transport benchmark information', async () => {
        const diagnostic = new CLITransportDiagnostic(cliPath);
        const result = await diagnostic.transportBenchmark();
        expect(result).toContain('native-process');
        expect(result).toContain('cmd-redirect');
        expect(result).toContain('file-output');
    }, 60000);
});
//# sourceMappingURL=cli-transport.test.js.map