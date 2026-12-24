export default function(request) {
  // Cloudflare Worker for PCB board preview
  // Serves the board geometry converted from JLC CLI output (real data)
  
  // Real board outline from JLC CLI: rectangle 96.5x49.5 at (0,0) on layer 11
  // Polygon format: ["R",0,0,96.5,49.5,0,0]
  const boardOutline = {
    polygon: ["R", 0, 0, 96.5, 49.5, 0, 0],
    layer: 11,
    id: "77ab51056bd3f644",
  };
  
  // Real components from JLC CLI (component_metadata.txt)
  // Real designators: U7, U36, U39, LDO10, USB19, F38, X13, LED13, SW13, U43
  const components = [
    { designator: "U7", name: "CH32V203C8T6", footprint: "LQFP-48(7x7)", lcscPart: "C3001172" },
    { designator: "U36", name: "HT16K33A-28SOP", footprint: "SOP-28", lcscPart: "C5444737" },
    { designator: "U39", name: "LSM6DS3TR-C", footprint: "LGA-14(2.5x3)", lcscPart: "C967633" },
    { designator: "LDO10", name: "ME6211C33M5G-N", footprint: "SOT-23-5", lcscPart: "C82942" },
    { designator: "USB19", name: "TYPE-C16PIN", footprint: "SMD", lcscPart: "C393939" },
    { designator: "F38", name: "ASMD1206-075", footprint: "1206", lcscPart: "C135339" },
    { designator: "X13", name: "X322512MSB4SI", footprint: "SMD3225-4P", lcscPart: "C9002" },
    { designator: "LED13", name: "NCD0402R1", footprint: "0402", lcscPart: "C130719" },
    { designator: "SW13", name: "TS-1088-AR02016", footprint: "SMD,4x3mm", lcscPart: "C720477" },
    { designator: "U43", name: "HX PZ2.54-1x4P ZZ", footprint: "插件,P=2.54mm", lcscPart: "C32713270" },
  ];
  
  // Generate HTML preview using real data from JLC CLI
  const html = `
<!DOCTYPE html>
<html>
<head>
  <title>PCB Board Preview - ${components.length} components</title>
  <style>
    body { font-family: Arial, sans-serif; margin: 20px; }
    .board { border: 1px solid black; width: ${boardOutline.polygon[3]}px; height: ${boardOutline.polygon[4]}px; }
    .component { margin: 5px; padding: 5px; border: 1px solid blue; }
  </style>
</head>
<body>
  <h1>PCB Board Preview</h1>
  <div class="board">
    <p>Board: ${boardOutline.polygon[3]} x ${boardOutline.polygon[4]} mm (layer ${boardOutline.layer}, id ${boardOutline.id})</p>
    <p>Polygon: ${JSON.stringify(boardOutline.polygon)}</p>
  </div>
  <h2>Components (${components.length}):</h2>
  ${components.map(comp => `<div class="component">${comp.designator}: ${comp.name} (${comp.footprint}, LCSC ${comp.lcscPart})</div>`).join("")}
</body>
</html>
`;
  
  return new Response(html, {
    headers: { "Content-Type": "text/html" },
  });
}