// Render PCB image in terminal using chafa-wasm
// Converts PNG image to ANSI text for terminal display

import fs from 'fs';
import { promisify } from 'util';
import { stdout } from 'process';
import Chafa from 'chafa-wasm';

async function renderPcbImage() {
  const chafa = await Chafa();
  const imageToAnsi = promisify(chafa.imageToAnsi);
  
  // Read the PCB image file using promise-based API
  const image = await fs.promises.readFile('C:\\Users\\TESTING\\pcb\\board_fixed.png');
  
  // Convert image to ANSI text
  const { ansi } = await imageToAnsi(image.buffer, {
    format: chafa.ChafaPixelMode.CHAFA_PIXEL_MODE_SYMBOLS.value,
    height: 25,
    fontRatio: 0.5,
    colors: chafa.ChafaCanvasMode.CHAFA_CANVAS_MODE_TRUECOLOR.value,
    colorExtractor: chafa.ChafaColorExtractor.CHAFA_COLOR_EXTRACTOR_AVERAGE.value,
    colorSpace: chafa.ChafaColorSpace.CHAFA_COLOR_SPACE_RGB.value,
    symbols: "block+border+space-wide-inverted",
    fill: "none",
    fg: 0xffffff,
    bg: 0x000000,
    fgOnly: false,
    dither: chafa.ChafaDitherMode.CHAFA_DITHER_MODE_NONE.value,
    ditherGrainWidth: 4,
    ditherGrainHeight: 4,
    ditherIntensity: 1.0,
    preprocess: true,
    threshold: 0.5,
    optimize: 5,
    work: 5,
  });
  
  // Write ANSI text to stdout
  stdout.write(ansi);
  
  console.log('PCB image rendered in terminal');
}

renderPcbImage().catch(e => console.error(e));