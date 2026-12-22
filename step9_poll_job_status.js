// Poll auto layout job status
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const pcbs = await eda.dmt_Pcb.getAllPcbsInfo();

let pcb = null;
if (pcbs && pcbs.length > 0) {
  pcb = pcbs[0];
}

if (!pcb) {
  return { error: 'No PCB found' };
}

// Poll job status for autoroute-1
const jobStatus = await eda.pcb_Document.getAutoJobStatus('autoroute-1');

return {
  projectId,
  pcbName: pcb.name,
  jobStatus,
};