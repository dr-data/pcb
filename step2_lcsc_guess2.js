// Try getByLcscIds with guessed LCSC numbers (simple sequential calls)
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const results = {};

// CH32V203C8T6 guess
try {
  const d = await eda.lib_Device.getByLcscIds('C88564', sysLib);
  results['CH32V203'] = { lcsc: 'C88564', device: d ? { name: d.name, uuid: d.uuid } : null };
} catch (e) {
  results['CH32V203_error'] = String(e);
}

// HT16K33 guess
try {
  const d = await eda.lib_Device.getByLcscIds('C88888', sysLib);
  results['HT16K33'] = { lcsc: 'C88888', device: d ? { name: d.name, uuid: d.uuid } : null };
} catch (e) {
  results['HT16K33_error'] = String(e);
}

// LSM6DS3TR-C guess
try {
  const d = await eda.lib_Device.getByLcscIds('C88889', sysLib);
  results['LSM6DS3'] = { lcsc: 'C88889', device: d ? { name: d.name, uuid: d.uuid } : null };
} catch (e) {
  results['LSM6DS3_error'] = String(e);
}

// ME6211 guess
try {
  const d = await eda.lib_Device.getByLcscIds('C88890', sysLib);
  results['ME6211'] = { lcsc: 'C88890', device: d ? { name: d.name, uuid: d.uuid } : null };
} catch (e) {
  results['ME6211_error'] = String(e);
}

return { sysLib, results };