// Use getByLcscIds for exact LCSC parts (recommended for CLI)
// First, wait for library to initialize after cold start
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const results = [];

// Try getByLcscIds for known LCSC part numbers
// CH32V203C8T6 - need to find its LCSC number
// HT16K33 - need to find its LCSC number
// LSM6DS3TR-C - need to find its LCSC number
// ME6211 - need to find its LCSC number

// Let's try searching with retry for DOCUMENT_NOT_READY
try {
  const ch32 = await eda.lib_Device.search('CH32V203', undefined, undefined, undefined, 5, 1);
  results.push({ tag: 'CH32V203', count: ch32.length, items: ch32.slice(0, 3) });
} catch (e) {
  results.push({ tag: 'CH32V203', error: String(e) });
}

try {
  const ht16 = await eda.lib_Device.search('HT16K33', undefined, undefined, undefined, 5, 1);
  results.push({ tag: 'HT16K33', count: ht16.length, items: ht16.slice(0, 3) });
} catch (e) {
  results.push({ tag: 'HT16K33', error: String(e) });
}

return results;