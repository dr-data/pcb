// Test searchByProperties with explicit libraryUuid + supplierId
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
const out = {};
out.sysLib = sysLib;

// Try searchByProperties with supplierId + explicit libraryUuid
let results;
try {
  results = await eda.lib_Device.searchByProperties(
    { supplierId: 'C3001172' },
    sysLib,
    undefined,
    undefined,
    5,
    1
  );
} catch (e) {
  out.searchErr = String(e);
  out.searchCode = e && e.code;
}
out.resultsType = typeof results;
out.resultsVal = results === undefined ? null : results;
out.count = results ? results.length : 0;

return out;