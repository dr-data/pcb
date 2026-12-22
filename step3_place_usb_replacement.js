// Place USB-C using reference board device UUIDs directly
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

// Try placing USB-C with the reference board's device name
const res = await eda.sch_SourcePrimitiveComponent.add({
  projectId,
  schematicName: sch.name,
  pageName: page.name,
  libraryUuid: sysLib,
  name: 'TYPE-C 16PIN 2MD(073)',
  x: 500,
  y: 100,
});

return {
  projectId,
  schName: sch.name,
  pageName: page.name,
  sysLib,
  res,
};