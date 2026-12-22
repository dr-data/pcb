const polylines = await eda.pcb_PrimitivePolyline.getAll();
const outlinePolylines = polylines.filter(p => p.layer === 11);
return outlinePolylines.map(p => ({ id: p.getState_PrimitiveId(), layer: p.getState_Layer(), polygon: p.polygon }));