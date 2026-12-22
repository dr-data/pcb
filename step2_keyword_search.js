// Search by keyword for each key component (with retry and error handling)
await new Promise(resolve => eda.sys_Timer.setTimeoutTimer('lib-init-delay', 3000, resolve));

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const results = {};

const keywords = ['CH32V203', 'HT16K33', 'LSM6DS3', 'ME6211', 'USB-C', 'fuse', '12MHz', '0402 LED', 'button', 'SWD'];

for (const kw of keywords) {
  try {
    const items = await eda.lib_Device.search(kw, sysLib, undefined, undefined, 5, 1);
    results[kw] = {
      count: items ? items.length : 0,
      items: items ? items.slice(0, 3).map((d) => ({ name: d.name, uuid: d.uuid, supplierId: d.supplierId })) : []
    };
  } catch (e) {
    results[kw] = { error: String(e), code: e && e.code };
  }
}

return { sysLib, results };