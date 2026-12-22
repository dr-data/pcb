// Diagnostic: check searchByProperties with explicit error capture
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
const out = {};
out.sysLib = sysLib;

let results, threw = false, errMsg = null;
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
  threw = true;
  errMsg = String(e);
  out.searchCode = e && e.code;
}
out.threw = threw;
out.errMsg = errMsg;
out.resultsType = typeof results;
out.resultsVal = results === undefined ? null : results;
out.count = results ? results.length : 0;

return out;