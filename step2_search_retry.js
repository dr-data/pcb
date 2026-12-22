// Retry batch search with explicit error handling and delay for library init
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

try {
  const groups = await eda.lib_Device.batchSearchDevices({
    queries: [
      { wd: 'CH32V203C8T6', limit: 3 },
      { wd: 'HT16K33', limit: 3 },
      { wd: 'LSM6DS3TR-C', limit: 3 },
      { wd: 'ME6211', limit: 3 },
    ],
  });
  return { sysLib, groups, ok: true };
} catch (e) {
  return { sysLib, error: String(e), message: e && e.message };
}