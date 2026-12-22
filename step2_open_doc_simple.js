// Simple: check pages, open first document, check libs
const pages = await eda.dmt_Schematic.getAllSchematicPagesInfo();
const out = {};
out.pageCount = pages ? pages.length : 0;

if (pages && pages.length > 0) {
  const tabId = await eda.dmt_EditorControl.openDocument(pages[0].uuid);
  out.tabId = tabId;
  await eda.dmt_EditorControl.waitForDocumentReady(tabId);
}

await new Promise(r => eda.sys_Timer.setTimeoutTimer('lib-init', 5000, r));
out.libReady = await eda.lib_LibrariesList.getLibrariesReadyState();
out.allLibs = await eda.lib_LibrariesList.getAllLibrariesList();
out.libCount = out.allLibs ? out.allLibs.length : 0;
out.sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
return out;