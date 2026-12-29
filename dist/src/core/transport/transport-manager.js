// CLI Transport Manager
// Unified transport layer for JLCPCB CLI interaction.
// Selects the simplest verified transport automatically.
// Caches verified transport capabilities for each CLI version and operating environment.
import { NativeProcessTransport } from './native-process-transport';
import { CmdTransport } from './cmd-transport';
import { FileOutputTransport } from './file-output-transport';
import { ConPTYTransport } from './conpty-transport';
import { TransportCapabilityDetector } from './transport-capability-detector';
import { OutputIntegrityValidator } from './output-integrity-validator';
import { StructuredResultParser } from './structured-result-parser';
// Transport manager
export class TransportManager {
    constructor(cliPath) {
        this.selectedTransport = null;
        this.cachedCapabilities = new Map();
        this.cliPath = cliPath;
        this.capabilityDetector = new TransportCapabilityDetector(cliPath);
        this.integrityValidator = new OutputIntegrityValidator();
        this.resultParser = new StructuredResultParser();
        this.nativeProcessTransport = new NativeProcessTransport(cliPath);
        this.cmdTransport = new CmdTransport(cliPath);
        this.fileOutputTransport = new FileOutputTransport(cliPath, 'C:\\Users\\TESTING\\pcb\\cli_output.txt');
        this.conPTYTransport = new ConPTYTransport(cliPath);
    }
    // Detect available transports
    async detectTransports() {
        const capabilities = await this.capabilityDetector.detect();
        this.cachedCapabilities = capabilities;
        return capabilities;
    }
    // Select the simplest verified transport
    async selectTransport() {
        const capabilities = await this.detectTransports();
        // Select the simplest verified transport
        // Prefer native-process, then cmd, then file-output, then conpty
        if (capabilities.get('native-process')?.available && capabilities.get('native-process')?.stdoutCapture) {
            this.selectedTransport = 'native-process';
            return 'native-process';
        }
        if (capabilities.get('cmd')?.available && capabilities.get('cmd')?.stdoutCapture) {
            this.selectedTransport = 'cmd';
            return 'cmd';
        }
        if (capabilities.get('file-output')?.available) {
            this.selectedTransport = 'file-output';
            return 'file-output';
        }
        if (capabilities.get('conpty')?.available) {
            this.selectedTransport = 'conpty';
            return 'conpty';
        }
        // No verified transport available
        this.selectedTransport = null;
        return null;
    }
    // Execute CLI command via selected transport
    async execute(command, args) {
        const transport = await this.selectTransport();
        if (!transport) {
            throw new Error('No verified transport available');
        }
        // Execute via selected transport
        const result = await this.executeViaTransport(transport, command, args);
        // Validate output integrity
        const validated = await this.integrityValidator.validate(result);
        // Parse structured result
        const parsed = await this.resultParser.parse(validated);
        return parsed;
    }
    // Execute via specific transport
    async executeViaTransport(transport, command, args) {
        switch (transport) {
            case 'native-process':
                return await this.nativeProcessTransport.execute(command, args);
            case 'cmd':
                return await this.cmdTransport.execute(command, args);
            case 'file-output':
                return await this.fileOutputTransport.execute(command, args);
            case 'conpty':
                return await this.conPTYTransport.execute(command, args);
            default:
                throw new Error(`Unsupported transport: ${transport}`);
        }
    }
}
//# sourceMappingURL=transport-manager.js.map