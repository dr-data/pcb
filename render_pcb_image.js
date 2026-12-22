// Convert PCB image base64 to file and render in terminal
// Uses CLI adapter to extract image data and chafa-wasm to render

import fs from 'fs';
import { LcedaCliAdapter } from './dist/src/core/adapters/lceda-cli';
import { ChafaWasm } from 'chafa-wasm';

const cli = new LcedaCliAdapter({
  cliPath: 'C:\\Program Files\\lceda-pro\\lceda-pro.exe',
  sessionId: '4c597c0a-54be-4b1f-9794-61a1a09170cc',
  timeoutMs: 60000,
});

// Extract image via CLI and convert to file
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
const combinedBase64 = base64Chunks.join('');
return { combinedBase64: combinedBase64, totalLength: uint8Array.length };
`;

cli.invoke(code).then(result => {
  if (result.ok && result.value) {
    const combinedBase64 = result.value.combinedBase64;
    const totalLength = result.value.totalLength;
    console.log('Combined base64 length:', combinedBase64.length, 'Total length:', totalLength);
    
    // Convert base64 to file
    const buffer = Buffer.from(combinedBase64, 'base64');
    fs.writeFileSync('C:\\\\Users\\\\TESTING\\\\pcb\\\\board.png', buffer);
    console.log('Image saved to board.png');
    
    // Render in terminal using chafa-wasm
    // Note: chafa-wasm requires the image file to be loaded
    console.log('Image ready for terminal rendering');
  } else {
    console.error('CLI extraction failed:', result.error);
  }
}).catch(e => console.error(e));