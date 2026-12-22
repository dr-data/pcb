// Verify PCB import: read back PCB primitives and netlist
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const pcbs = await eda.dmt_Pcb.getAllPcbsInfo();

let pcb = null;
if (pcbs && pcbs.length > 0) {
  pcb = pcbs[0];
}

if (!pcb) {
  return { error: 'No PCB found' };
}

// Get all PCB primitive IDs
const ids = await eda.pcb_PrimitiveComponent.getAllPrimitiveId();

// Get all PCB components
const components = await eda.pcb_PrimitiveComponent.getAll(ids);

// Get netlist
const netlist = await eda.pcb_Net.getNetlist();

return {
  projectId,
  pcbName: pcb.name,
  ids,
  components,
  netlist,
};