// Comprehensive API diagnostic with error handling
const out = {};

// Environment info
out.isClient = eda.sys_Environment.isClient();
out.version = eda.sys_Environment.getEditorCurrentVersion();
out.isHalfOffline = eda.sys_Environment.isHalfOfflineMode();
out.sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
out.libReady = await eda.lib_LibrariesList.getLibrariesReadyState();
out.allLibs = await eda.lib_LibrariesList.getAllLibrariesList();
out.libCount = out.allLibs ? out.allLibs.length : 0;

// Diagnostic wrapper
async function debugApi(name, fn) {
  const start = Date.now();
  try {
    const result = await fn();
    out[name] = {
      duration: Date.now() - start,
      type: typeof result,
      isUndefined: result === undefined,
      isNull: result === null,
      isArray: Array.isArray(result),
      result: result === undefined ? null : result,
    };
    return result;
  } catch (error) {
    out[name] = {
      duration: Date.now() - start,
      name: error?.name,
      message: error?.message,
      stack: error?.stack,
      cause: error?.cause,
      raw: String(error),
      properties: error ? Object.getOwnPropertyNames(error) : [],
      code: error?.code,
    };
    throw error;
  }
}

// Test getByLcscIds with explicit libraryUuid
try {
  await debugApi('getByLcscIds_C3001172', async () => {
    return await eda.lib_Device.getByLcscIds('C3001172', out.sysLib, true);
  });
} catch (e) {
  out.getByLcscIdsError = String(e);
}

// Test searchByProperties with explicit libraryUuid
try {
  await debugApi('searchByProperties_C3001172', async () => {
    return await eda.lib_Device.searchByProperties(
      { supplierId: 'C3001172' },
      out.sysLib,
      undefined,
      undefined,
      5,
      1
    );
  });
} catch (e) {
  out.searchByPropertiesError = String(e);
}

// Test batchSearchDevices
try {
  await debugApi('batchSearchDevices', async () => {
    return await eda.lib_Device.batchSearchDevices({
      queries: [
        { wd: 'CH32V203C8T6', limit: 3 },
        { wd: 'HT16K33A', limit: 3 },
      ],
    });
  });
} catch (e) {
  out.batchSearchDevicesError = String(e);
}

return out;