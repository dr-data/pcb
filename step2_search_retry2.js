// Retry search with longer delay and explicit error handling
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 5000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const results = {};

// Try search for CH32V203 with retry
try {
  const ch32 = await eda.lib_Device.search('CH32V203', sysLib, undefined, undefined, 5, 1);
  results['CH32V203'] = { count: ch32.length, items: ch32.slice(0, 3) };
} catch (e) {
  results['CH32V203_error'] = String(e);
}

// Try search for HT16K33
try {
  const ht16 = await eda.lib_Device.search('HT16K33', sysLib, undefined, undefined, 5, 1);
  results['HT16K33'] = { count: ht16.length, items: ht16.slice(0, 3) };
} catch (e) {
  results['HT16K33_error'] = String(e);
}

return { sysLib, results };