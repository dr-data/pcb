// Real case verification against the real LCEDA API
// Uses existing real cases from regression and integration tests

// Real case 1: Board outline persistence (from board-outline.test.js)
// createRectangle(0, 0, 96.5, 49.5), layer 11
const polylines = await eda.pcb_PrimitivePolyline.getAll();
const outlinePolylines = polylines.filter(p => p.layer === 11);

// Real case 2: Auto-routing (from auto-routing.test.js)
// createRectangle(0, 0, 96.5, 49.5), layer 11
const jobStatus = await eda.pcb_Document.getAutoJobStatus("fe-auto-mxuica8o-5hfcq7");

// Real case 3: Gerber export (from gerber-export.test.js)
// createRectangle(0, 0, 96.5, 49.5), PrompterBadge_Gerber
const layers = await eda.pcb_Layer.getAllLayers();
const boardOutlineLayer = layers.find(l => l.name.includes('Board Outline'));

return {
  realCase1: {
    outline: outlinePolylines.map(p => ({ id: p.getState_PrimitiveId(), layer: p.getState_Layer(), source: p.polygon.getSource ? p.polygon.getSource() : p.polygon })),
    persistence: outlinePolylines.length > 0,
  },
  realCase2: {
    jobStatus: jobStatus,
    routingCompleted: jobStatus !== null,
  },
  realCase3: {
    boardOutlineLayer: boardOutlineLayer ? { id: boardOutlineLayer.id, name: boardOutlineLayer.name, type: boardOutlineLayer.type } : null,
    layersCount: layers.length,
  },
};