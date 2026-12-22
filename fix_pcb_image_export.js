// Fix PCB image export: decode Base64 chunks separately and concatenate binary buffers
// This avoids padding accumulation when concatenating encoded strings

import fs from 'fs';
import { LcedaCliAdapter } from './dist/src/core/adapters/lceda-cli';

const cli = new LcedaCliAdapter({
  cliPath: 'C:\\Program Files\\lceda-pro\\lceda-pro.exe',
  sessionId: '4c597c0a-54be-4b1f-9794-61a1a09170cc',
  timeoutMs: 60000,
});

// Extract image via CLI with chunked Base64 approach
const code = `
const image = await eda.dmt_EditorControl.getCurrentRenderedAreaImage();
const blob = image;
const data = await blob.arrayBuffer();
const uint8Array = new Uint8Array(data);
const chunks = [];
for (let i = 0; i < uint8Array.length; i += 1000) {
  chunks.push(uint8Array.slice(i, i + 1000));
}
const base64Chunks = [];
for (const chunk of chunks) {
  const base64 = btoa(String.fromCharCode(...chunk));
  base64Chunks.push(base64);
}
return { base64Chunks: base64Chunks, totalLength: uint8Array.length };
`;

cli.invoke(code).then(result => {
  if (result.ok && result.value) {
    const base64Chunks = result.value.base64Chunks;
    const totalLength = result.value.totalLength;
    
    console.log('Base64 chunks:', base64Chunks.length);
    console.log('Total length:', totalLength);
    
    // Decode each chunk separately and concatenate binary buffers
    const buffers = base64Chunks.map(chunk => Buffer.from(chunk, 'base64'));
    const imageBuffer = Buffer.concat(buffers);
    
    console.log('Decoded buffer size:', imageBuffer.length);
    console.log('Expected size:', totalLength);
    
    // Verify PNG signature
    const pngSignature = [0x89, 0x50, 0x4E, 0x47, 0x0D, 0x0A, 0x1A, 0x0A];
    const signatureMatch = imageBuffer.slice(0, 8).equals(Buffer.from(pngSignature));
    console.log('PNG signature match:', signatureMatch);
    
    // Write PNG file
    fs.writeFileSync('C:\\\\Users\\\\TESTING\\\\pcb\\\\board_fixed.png', imageBuffer);
    console.log('PNG file written to board_fixed.png');
    console.log('File size:', imageBuffer.length);
    
    // Validate PNG integrity
    console.log('PNG validation:', signatureMatch ? 'PASS' : 'FAIL');
  } else {
    console.error('CLI extraction failed:', result.error);
  }
}).catch(e => console.error(e));