// Simple search for one device with retry
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

try {
  const results = await eda.lib_Device.search('CH32V203', sysLib, undefined, undefined, 5, 1);
  return { sysLib, results, count: results.length, ok: true };
} catch (e) {
  return { sysLib, error: String(e), message: e && e.message };
}