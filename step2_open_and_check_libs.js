// Open project and schematic page to trigger library loading, then check libs
const current = await eda.dmt_Project.getCurrentProjectInfo();
if (!current) {
  return { error: 'no current project' };
}

// Open the project
const opened = await eda.dmt_Project.openProject(current.uuid);
await eda.dmt_Project.waitForReady();

// Get the first schematic page and open it
const pages = await eda.dmt_Schematic.getAllSchematicPagesInfo();
if (pages && pages.length > 0) {
  const tabId = await eda.dmt_EditorControl.openDocument(pages[0].uuid);
  await eda.dmt_EditorControl.waitForDocumentReady(tabId);
}

// Wait for library init
await new Promise(r => eda.sys_Timer.setTimeoutTimer('lib-init', 5000, r));

// Check libraries
const out = {};
out.libReady = await eda.lib_LibrariesList.getLibrariesReadyState();
out.allLibs = await eda.lib_LibrariesList.getAllLibrariesList();
out.libCount = out.allLibs ? out.allLibs.length : 0;
out.sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

// Try getByLcscIds after opening
let d;
try {
  d = await eda.lib_Device.getByLcscIds('C3001172', out.sysLib);
} catch (e) {
  out.err = String(e);
}
out.dType = typeof d;
out.dVal = d === undefined ? null : d;

return out;