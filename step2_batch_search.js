// Batch search for key components (recommended for CLI)
const groups = await eda.lib_Device.batchSearchDevices({
  queries: [
    { wd: 'CH32V203C8T6', limit: 3 },
    { wd: 'HT16K33', limit: 3 },
    { wd: 'LSM6DS3TR-C', limit: 3 },
    { wd: 'ME6211', limit: 3 },
    { wd: 'USB-C', limit: 3 },
    { wd: '0.75A fuse', limit: 3 },
    { wd: '12MHz crystal', limit: 3 },
    { wd: '0402 LED', limit: 3 },
    { wd: 'RESET button', limit: 3 },
    { wd: 'BOOT button', limit: 3 },
    { wd: 'MODE button', limit: 3 },
    { wd: 'SWD header', limit: 3 },
  ],
});

// Read back the results
const out = {};
groups.forEach((group, i) => {
  out['q' + i] = {
    wd: group.wd,
    total: group.total,
    devices: group.devices.slice(0, 3).map((d) => ({
      uuid: d.uuid,
      displayTitle: d.displayTitle,
      symbol: d.symbol ? d.symbol.displayTitle : null,
      footprint: d.footprint ? d.footprint.displayTitle : null,
      supplierId: d.supplierId,
    })),
  };
});
return out;