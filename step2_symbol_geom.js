// Try LIB_Symbol.getGeometry with system library UUID
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

// Try getGeometry with a known symbol UUID (guess)
// Let's try with the system library UUID
try {
  const geom = await eda.lib_Symbol.getGeometry('some-symbol-uuid', sysLib);
  return { sysLib, geom, ok: !!geom };
} catch (e) {
  return { sysLib, error: String(e), message: e && e.message };
}