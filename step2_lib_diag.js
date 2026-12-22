// Diagnose library state and search in half-offline mode
const out = {};

// Check library ready state
try {
  out.readyState = await eda.lib_LibrariesList.getLibrariesReadyState();
} catch (e) {
  out.readyState_error = String(e);
}

// Get system library UUID
try {
  out.sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
} catch (e) {
  out.sysLib_error = String(e);
}

// Wait for library init
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init', 5000, resolve));

// Try search with explicit catch
try {
  const results = await eda.lib_Device.search('CH32V203', out.sysLib, undefined, undefined, 5, 1);
  out.searchResult = { isArray: Array.isArray(results), length: results ? results.length : 0 };
} catch (e) {
  out.search_error = String(e);
  out.search_error_code = e && e.code;
}

return out;