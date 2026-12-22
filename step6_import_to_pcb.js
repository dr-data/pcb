// Import schematic changes to PCB using force mode
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const schematics = await eda.dmt_Schematic.getAllSchematicsInfo();
const pcbs = await eda.dmt_Pcb.getAllPcbsInfo();

let sch = null;
for (const s of schematics) {
  if (s.name === 'Schematic1') {
    sch = s;
    break;
  }
}

if (!sch) {
  return { error: 'Schematic1 not found' };
}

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

// Import schematic changes with force mode
const importResult = await eda.pcb_Document.importChanges(sch.uuid, true);

return {
  projectId,
  schName: sch.name,
  pcbName: pcb.name,
  tabId,
  importResult,
};