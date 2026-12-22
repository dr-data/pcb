// Look up each device by LCSC part number using getByLcscIds
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const lcscMap = {
  'CH32V203': 'C3001172',
  'HT16K33A': 'C5444738',
  'LSM6DS3': 'C967633',
  'ME6211': 'C82942',
  'USB-C': 'C2988369',
  'fuse': 'C70135',
  'crystal': 'C97206',
  'LED': 'C130719',
  'button': 'C2939222',
  'SWD': 'C2905006',
};

const results = {};

for (const [key, lcsc] of Object.entries(lcscMap)) {
  try {
    const device = await eda.lib_Device.getByLcscIds(lcsc, sysLib);
    results[key] = {
      lcsc,
      found: !!device,
      name: device ? device.name : null,
      uuid: device ? device.uuid : null,
      supplierId: device ? device.supplierId : null,
    };
  } catch (e) {
    results[key] = { lcsc, error: String(e), code: e && e.code };
  }
}

return { sysLib, results };