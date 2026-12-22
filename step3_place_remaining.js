// Place remaining components one by one, collect results simply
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

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const names = [
  'LSM6DS3TR-C',
  'ME6211C33M5G-N',
  'TYPE-C 16PIN 2MD(073)',
  'ASMD1206-075',
  'X322512MSB4SI',
  'NCD0402R1',
  'TS-1088-AR02016',
  'HX PZ2.54-1X4P ZZ',
];

const results = [];

for (let i = 0; i < names.length; i++) {
  const name = names[i];
  const x = 300 + i * 100;
  const y = 100;
  try {
    const res = await eda.sch_SourcePrimitiveComponent.add({
      projectId,
      schematicName: sch.name,
      pageName: page.name,
      libraryUuid: sysLib,
      name,
      x,
      y,
    });
    results.push({
      name,
      ok: res.ok,
      primitiveId: res.value ? res.value.primitiveId : null,
      designator: res.value ? res.value.designator : null,
    });
  } catch (e) {
    results.push({ name, error: String(e), code: e && e.code });
  }
}

return { projectId, schName: sch.name, pageName: page.name, sysLib, results };