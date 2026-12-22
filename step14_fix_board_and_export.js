// Fix board outline, configure 4-layer stack, and export files
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const pcbs = await eda.dmt_Pcb.getAllPcbsInfo();

let pcb = null;
if (pcbs && pcbs.length > 0) {
  pcb = pcbs[0];
}

if (!pcb) {
  return { error: 'No PCB found' };
}

// Open PCB document
const tabId = await eda.dmt_EditorControl.openDocument(pcb.uuid);
if (!tabId || !(await eda.dmt_EditorControl.waitForDocumentReady(tabId))) {
  return { error: 'PCB not ready' };
}

// Activate PCB document
if (!(await eda.dmt_EditorControl.activateDocument(tabId))) {
  return { error: 'Cannot activate PCB' };
}

// Configure 4-layer stack
const layerResult = await eda.pcb_Layer.setTheNumberOfCopperLayers(4);

// Draw closed board outline (96.5 x 49.5 mm) as a closed polyline
// Board coordinate Y upward is positive, so top-left corner is (0, 0)
// Polyline source array: [x, y, 'L', x2, y2, x3, y3, ...] with explicit vertices
// Closed loop: start at (0,0), go right to (96.5,0), up to (96.5,49.5), left to (0,49.5), back to (0,0)
const boardPolygon = eda.pcb_MathPolygon.createPolygon([0, 0, 'L', 96.5, 0, 96.5, 49.5, 0, 49.5, 0, 0]);

// Create polyline on BOARD_OUTLINE layer (11)
const boardLine = await eda.pcb_PrimitivePolyline.create('', 11, boardPolygon, 0, false);

// Export Gerber file
const gerberFile = await eda.pcb_ManufactureData.getGerberFile('PrompterBadge_Gerber');

// Export BOM file
const bomFile = await eda.pcb_ManufactureData.getBomFile('PrompterBadge_BOM', 'xlsx');

// Export coordinate file (PickAndPlace)
const pickAndPlaceFile = await eda.pcb_ManufactureData.getPickAndPlaceFile('PrompterBadge_PickAndPlace', 'xlsx', 'mm');

return {
  projectId,
  pcbName: pcb.name,
  tabId,
  layerResult,
  boardPolygon,
  boardLine,
  gerberFile,
  bomFile,
  pickAndPlaceFile,
};