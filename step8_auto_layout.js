// Start auto layout job for PCB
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

// Start auto layout job
const jobHandle = await eda.pcb_Document.startAutoLayout();

return {
  projectId,
  pcbName: pcb.name,
  tabId,
  jobHandle,
};