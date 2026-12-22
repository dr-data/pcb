// Check the board outline coordinate system
// The polygon source array uses SVG coordinate system (Y downward positive)
// while other pro-api interfaces use Cartesian coordinate system (Y upward positive)
const polylines = await eda.pcb_PrimitivePolyline.getAll();
const outlinePolylines = polylines.filter(p => p.layer === 11);
const result = outlinePolylines.map(p => ({
  id: p.getState_PrimitiveId(),
  layer: p.getState_Layer(),
  source: p.polygon.getSource ? p.polygon.getSource() : p.polygon,
}));
return result;