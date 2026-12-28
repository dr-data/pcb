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

// Transport type
export type TransportType = 'native-process' | 'cmd' | 'file-output' | 'conpty' | 'powershell';

// Transport capability
export interface TransportCapability {
  type: TransportType;
  available: boolean;
  stdoutCapture: boolean;
  stderrCapture: boolean;
  binarySupport: boolean;
  largeOutputSupport: boolean;
}

// Transport manager
export class TransportManager {
  private cliPath: string;
  private capabilityDetector: TransportCapabilityDetector;
  private integrityValidator: OutputIntegrityValidator;
  private resultParser: StructuredResultParser;
  
  private nativeProcessTransport: NativeProcessTransport;
  private cmdTransport: CmdTransport;
  private fileOutputTransport: FileOutputTransport;
  private conPTYTransport: ConPTYTransport;
  
  private selectedTransport: TransportType | null = null;
  private cachedCapabilities: Map<TransportType, TransportCapability> = new Map();

  constructor(cliPath: string) {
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
  async detectTransports(): Promise<Map<TransportType, TransportCapability>> {
    const capabilities = await this.capabilityDetector.detect();
    this.cachedCapabilities = capabilities;
    return capabilities;
  }

  // Select the simplest verified transport
  async selectTransport(): Promise<TransportType | null> {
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
  async execute(command: string, args: string[]): Promise<StructuredResult> {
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
  private async executeViaTransport(transport: TransportType, command: string, args: string[]): Promise<any> {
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

// Structured result
export interface StructuredResult {
  ok: boolean;
  value: any;
  error?: {
    code: string;
    message: string;
    cause?: any;
  };
  logs: string[];
  durationMs: number;
  byteCount: number;
  integrityValid: boolean;
}