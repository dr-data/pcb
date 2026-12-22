// Diagnostic: place TYPE-C component with error capture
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

let page = null;
if (sch && sch.page && sch.page.length > 0) {
  page = sch.page[0];
}
out.pageName = page ? page.name : null;

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
out.sysLib = sysLib;

let res, threw = false, errMsg = null;
try {
  res = await eda.sch_SourcePrimitiveComponent.add({
    projectId,
    schematicName: 'Schematic1',
    pageName: 'P1',
    libraryUuid: sysLib,
    name: 'TYPE-C 16PIN 2MD(073)',
    x: 500,
    y: 100,
  });
} catch (e) {
  threw = true;
  errMsg = String(e);
  out.addCode = e && e.code;
}

out.threw = threw;
out.errMsg = errMsg;
out.resType = typeof res;
out.resVal = res === undefined ? null : res;

return out;