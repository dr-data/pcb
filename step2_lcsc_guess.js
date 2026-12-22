// Try getByLcscIds with guessed LCSC numbers for key components
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const results = {};

// Guesses for common components (these may not match real parts)
const guesses = {
  'CH32V203C8T6': 'C88564',
  'HT16K33': 'C88888',
  'LSM6DS3TR-C': 'C88889',
  'ME6211': 'C88890',
  'USB-C': 'C88891',
  '0.75A fuse': 'C88892',
  '12MHz crystal': 'C88893',
  '0402 red LED': 'C88894',
};

for (const [name, lcsc] of Object.entries(guesses) {
  try {
    const device = await eda.lib_Device.getByLcscIds(lcsc, sysLib);
    results[name] = { lcsc, device: device ? { name: device.name, uuid: device.uuid, supplierId: device.supplierId } : null };
  } catch (e) {
    results[name] = { lcsc, error: String(e) };
  }
}

return { sysLib, results };