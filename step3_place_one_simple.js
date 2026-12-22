// Simple: place one component (CH32V203C8T6) with correct identity
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const schematics = await eda.dmt_Schematic.getAllSchematicsInfo();

// Find Schematic1 by name (simple loop, no arrow function)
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

const res = await eda.sch_SourcePrimitiveComponent.add({
  projectId,
  schematicName: sch.name,
  pageName: page.name,
  libraryUuid: sysLib,
  name: 'CH32V203C8T6',
  x: 100,
  y: 100,
});

return {
  identity: { projectId, schematicName: sch.name, pageName: page.name },
  sysLib,
  res,
};