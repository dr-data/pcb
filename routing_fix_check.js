// Check if the board outline can be fixed by redrawing with correct coordinate system
// The polygon source array uses SVG coordinate system (Y downward positive)
// Need to negate the Y coordinates when converting from Cartesian to SVG
const polylines = await eda.pcb_PrimitivePolyline.getAll();
const outlinePolylines = polylines.filter(p => p.layer === 11);
const result = outlinePolylines.map(p => ({
  id: p.getState_PrimitiveId(),
  layer: p.getState_Layer(),
  source: p.polygon.getSource ? p.polygon.getSource() : p.polygon,
}));

// Check the current auto-routing job status
const jobStatus = await eda.pcb_Document.getAutoJobStatus("fe-auto-mxuica8o-5hfcq7");

return {
  outline: result,
  jobStatus: jobStatus,
};