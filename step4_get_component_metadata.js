// Get component metadata for all placed components
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const schematics = await eda.dmt_Schematic.getAllSchematicsInfo();

let sch = null;
for (const s of schematics) {
  if (s.name === 'Schematic1') {
    sch = s;
    break;
  }
}

if (!sch) {
  return { error: 'Schematic1 not found' };
}

let page = null;
if (sch && sch.page && sch.page.length > 0) {
  page = sch.page[0];
}

if (!page) {
  return { error: 'No page in Schematic1' };
}

// Component primitiveIds from placement results
const primitiveIds = [
  'd35e409bea58bbd8', // CH32V203C8T6 (U7)
  'cd5f4c856cb93ba3', // HT16K33A-28SOP (U36)
  'fa42e191ffa31982', // LSM6DS3TR-C (U39)
  '393dfd104b4f3a4d', // ME6211C33M5G-N (LDO10)
  '251e770441708103', // TYPE-C16PIN (USB19)
  'aa25a2f6023110c5', // ASMD1206-075 (F38)
  'ed8864f3249d5fdf', // X322512MSB4SI (X13)
  '0cab743b1d7803ba', // NCD0402R1 (LED13)
  '810127a4a220fb02', // TS-1088-AR02016 (SW13)
  'e3b9290911ebfb3f', // HX PZ2.54-1X4P ZZ (U43)
];

const results = [];

for (let i = 0; i < primitiveIds.length; i++) {
  const primitiveId = primitiveIds[i];
  try {
    const res = await eda.sch_SourcePrimitiveComponent.get({
      projectId,
      schematicName: sch.name,
      pageName: page.name,
      primitiveId,
    });
    results.push({
      primitiveId,
      ok: res.ok,
      value: res.value ? res.value : null,
    });
  } catch (e) {
    results.push({ primitiveId, error: String(e), code: e && e.code });
  }
}

return { projectId, schName: sch.name, pageName: page.name, results };