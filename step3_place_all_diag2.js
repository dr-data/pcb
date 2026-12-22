// Diagnostic: place all components one by one with error capture
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const schematics = await eda.dmt_Schematic.getAllSchematicsInfo();

const out = {};
out.projectId = projectId;
out.schCount = schematics ? schematics.length : 0;

let sch = null;
for (const s of schematics) {
  if (s.name === 'Schematic1') {
    sch = s;
    break;
  }
}
out.schFound = !!sch;

if (sch) {
  const page = sch.page[0];
  out.pageFound = !!page;
  out.pageName = page ? page.name : null;
}

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
out.sysLib = sysLib;

const names = [
  'CH32V203C8T6',
  'HT16K33A-28SOP',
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
  const x = 100 + i * 100;
  const y = 100;
  let res, threw = false, errMsg = null;
  try {
    res = await eda.sch_SourcePrimitiveComponent.add({
      projectId,
      schematicName: 'Schematic1',
      pageName: 'P1',
      libraryUuid: sysLib,
      name,
      x,
      y,
    });
  } catch (e) {
    threw = true;
    errMsg = String(e);
  }
  results.push({
    name,
    threw,
    errMsg,
    resType: typeof res,
    resVal: res === undefined ? null : res,
  });
}

out.results = results;
return out;