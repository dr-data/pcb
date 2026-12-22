// Place all key components using device names from reference board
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

const page = sch.page[0];
if (!page) {
  return { error: 'No page in Schematic1' };
}

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const identity = {
  projectId,
  schematicName: sch.name,
  pageName: page.name,
};

// Device names from reference board (with LCSC part numbers)
const devices = [
  { name: 'CH32V203C8T6', lcsc: 'C3001172', x: 100, y: 100 },
  { name: 'HT16K33A-28SOP', lcsc: 'C5444737', x: 200, y: 100 },
  { name: 'LSM6DS3TR-C', lcsc: 'C967633', x: 300, y: 100 },
  { name: 'ME6211C33M5G-N', lcsc: 'C82942', x: 400, y: 100 },
  { name: 'TYPE-C 16PIN 2MD(073)', lcsc: 'C2765186', x: 500, y: 100 },
  { name: 'ASMD1206-075', lcsc: 'C135339', x: 600, y: 100 },
  { name: 'X322512MSB4SI', lcsc: 'C9002', x: 700, y: 100 },
  { name: 'NCD0402R1', lcsc: 'C130719', x: 800, y: 100 },
  { name: 'TS-1088-AR02016', lcsc: 'C720477', x: 900, y: 100 },
  { name: 'HX PZ2.54-1X4P ZZ', lcsc: 'C32713270', x: 1000, y: 100 },
];

const results = {};

for (const dev of devices) {
  try {
    const res = await eda.sch_SourcePrimitiveComponent.add({
      ...identity,
      libraryUuid: sysLib,
      name: dev.name,
      x: dev.x,
      y: dev.y,
    });
    results[dev.name] = {
      lcsc: dev.lcsc,
      ok: res.ok,
      primitiveId: res.value ? res.value.primitiveId : null,
      designator: res.value ? res.value.designator : null,
      error: res.error ? { code: res.error.code, message: res.error.message } : null,
    };
  } catch (e) {
    results[dev.name] = { lcsc: dev.lcsc, error: String(e), code: e && e.code };
  }
}

return { identity, sysLib, results };