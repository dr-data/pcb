// Try getAllLibrariesList and getLibrariesReadyState in online mode
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const out = {};
try {
  out.readyState = await eda.lib_LibrariesList.getLibrariesReadyState();
} catch (e) {
  out.readyState_error = String(e);
}
try {
  out.allLibraries = await eda.lib_LibrariesList.getAllLibrariesList();
  out.libraryCount = out.allLibraries ? out.allLibraries.length : 0;
} catch (e) {
  out.allLibraries_error = String(e);
}
return out;