const layers = await eda.pcb_Layer.getAllLayers();
return layers.map(l => ({ id: l.id, name: l.name, type: l.type, status: l.layerStatus }));