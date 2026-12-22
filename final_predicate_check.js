// Final predicate check against the real LCEDA API
// Predicate: board outline persisted on correct layer, correct coordinate system, auto-routing completes
const polylines = await eda.pcb_PrimitivePolyline.getAll();
const outlinePolylines = polylines.filter(p => p.layer === 11);
const layers = await eda.pcb_Layer.getAllLayers();
const boardOutlineLayer = layers.find(l => l.name.includes('Board Outline'));

// Check the current auto-routing job status
const jobStatus = await eda.pcb_Document.getAutoJobStatus("fe-auto-mxuica8o-5hfcq7");

return {
  outline: outlinePolylines.map(p => ({ id: p.getState_PrimitiveId(), layer: p.getState_Layer(), source: p.polygon.getSource ? p.polygon.getSource() : p.polygon })),
  boardOutlineLayer: boardOutlineLayer ? { id: boardOutlineLayer.id, name: boardOutlineLayer.name, type: boardOutlineLayer.type } : null,
  jobStatus: jobStatus,
  layersCount: layers.length,
};