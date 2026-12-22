// Runtime inspection of manufacturing export API
// Investigate actual runtime objects of getGerberFile(), getBomFile(), getPickAndPlaceFile()
// before serializing the result, to determine whether empty {} is valid Blob serialization or actual empty content.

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

// Inspect runtime objects before serialization
const gerberRuntime = await eda.pcb_ManufactureData.getGerberFile();
const bomRuntime = await eda.pcb_ManufactureData.getBomFile();
const pickAndPlaceRuntime = await eda.pcb_ManufactureData.getPickAndPlaceFile();

// Inspect runtime properties
const gerberInfo = {
  constructor: gerberRuntime?.constructor?.name,
  type: typeof gerberRuntime,
  tag: gerberRuntime?.[Symbol.toStringTag],
  properties: Object.keys(gerberRuntime || {}),
  isArrayBuffer: typeof gerberRuntime?.arrayBuffer === 'function',
  isText: typeof gerberRuntime?.text === 'function',
  blobSize: gerberRuntime?.size,
  jsonSerialize: JSON.stringify(gerberRuntime),
};

const bomInfo = {
  constructor: bomRuntime?.constructor?.name,
  type: typeof bomRuntime,
  tag: bomRuntime?.[Symbol.toStringTag],
  properties: Object.keys(bomRuntime || {}),
  isArrayBuffer: typeof bomRuntime?.arrayBuffer === 'function',
  isText: typeof bomRuntime?.text === 'function',
  blobSize: bomRuntime?.size,
  jsonSerialize: JSON.stringify(bomRuntime),
};

const pickAndPlaceInfo = {
  constructor: pickAndPlaceRuntime?.constructor?.name,
  type: typeof pickAndPlaceRuntime,
  tag: pickAndPlaceRuntime?.[Symbol.toStringTag],
  properties: Object.keys(pickAndPlaceRuntime || {}),
  isArrayBuffer: typeof pickAndPlaceRuntime?.arrayBuffer === 'function',
  isText: typeof pickAndPlaceRuntime?.text === 'function',
  blobSize: pickAndPlaceRuntime?.size,
  jsonSerialize: JSON.stringify(pickAndPlaceRuntime),
};

return {
  projectId,
  pcbName: pcb.name,
  tabId,
  gerberInfo,
  bomInfo,
  pickAndPlaceInfo,
};
