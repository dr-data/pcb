// Start auto routing job for PCB using ULTRA_FAST optimization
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

// Get layers, net classes, differential pairs, rule config
const layers = await eda.pcb_Layer.getAllLayers();
const signalLayers = layers.filter(l => l.type === 'SIGNAL' && l.layerStatus === 1);

const netClasses = await eda.pcb_Drc.getAllNetClasses();

const diffPairs = await eda.pcb_Drc.getAllDifferentialPairs();
const pairList = Array.isArray(diffPairs) ? diffPairs : Object.values(diffPairs);

const ruleCfg = await eda.pcb_Drc.getCurrentRuleConfiguration();
const cfg = ruleCfg?.config ?? {};

const netRules = await eda.pcb_Drc.getNetRules();
const trackRuleName = (netRules.find(r => r.type === 'net' && r.name === 'VCC') ?? {}).Track;
const trackRules = trackRuleName && trackRuleName !== 'default' ? cfg.Physics?.Track?.[trackRuleName] : undefined;

const firstLayerData = trackRules ? Object.values(trackRules.form?.data ?? {})[0] : undefined;
const width = firstLayerData?.defaultValue;

// Start auto routing job with ULTRA_FAST optimization
const job = await eda.pcb_Document.startAutoRouting({
  optimization: EPCB_AutoRoutingOptimization.ULTRA_FAST,
  existingPrimitiveMode: EPCB_AutoRoutingExistingPrimitiveMode.REMOVE,
  engineConfig: {
    layers: signalLayers.map(l => ({ id: l.id })),
    classes: netClasses.map(c => ({ name: c.name, nets: c.nets, width })),
    pairClasses: pairList.map(p => ({ pairs: [p.name], layers: signalLayers.map(l => l.id) })),
  },
});

return {
  projectId,
  pcbName: pcb.name,
  tabId,
  job,
  layers,
  signalLayers,
  netClasses,
  diffPairs,
  pairList,
  ruleCfg,
  cfg,
  netRules,
  trackRuleName,
  trackRules,
  firstLayerData,
  width,
};