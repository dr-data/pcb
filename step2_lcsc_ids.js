// Try getByLcscIds for known LCSC part numbers
// Wait for library init after cold start
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const results = {};

// CH32V203C8T6 - WCH chip, need LCSC number
// Let's try a few known LCSC numbers for common components
try {
  // ME6211 LDO - common LCSC number
  const me6211 = await eda.lib_Device.getByLcscIds('C88888', sysLib);
  results['ME6211'] = me6211;
} catch (e) {
  results['ME6211_error'] = String(e);
}

// Let's also try searching for CH32V203 by keyword
try {
  const ch32 = await eda.lib_Device.search('CH32V203', sysLib, undefined, undefined, 5, 1);
  results['CH32V203_search'] = ch32.slice(0, 3);
} catch (e) {
  results['CH32V203_search_error'] = String(e);
}

return { sysLib, results };