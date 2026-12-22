// Try to get system library UUID in online mode
try {
  const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
  return { sysLib, ok: true };
} catch (e) {
  return { error: String(e), message: e && e.message };
}