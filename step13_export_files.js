// Export Gerber, BOM, and coordinate files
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

// Export Gerber file
const gerberFile = await eda.pcb_ManufactureData.getGerberFile();

// Export BOM file
const bomFile = await eda.pcb_ManufactureData.getBomFile();

// Export coordinate file (PickAndPlace)
const pickAndPlaceFile = await eda.pcb_ManufactureData.getPickAndPlaceFile();

return {
  projectId,
  pcbName: pcb.name,
  tabId,
  gerberFile,
  bomFile,
  pickAndPlaceFile,
};