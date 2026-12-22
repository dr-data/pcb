// Search for key devices in the system library
const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

const searches = [];
// Main controller
searches.push(await eda.lib_Device.search('CH32V203'));
// LED driver
searches.push(await eda.lib_Device.search('HT16K33'));
// IMU
searches.push(await eda.lib_Device.search('LSM6DS3'));
// LDO regulator
searches.push(await eda.lib_Device.search('ME6211'));
// USB-C
searches.push(await eda.lib_Device.search('USB-C'));
// Resettable fuse
searches.push(await eda.lib_Device.search('fuse'));
// Crystal
searches.push(await eda.lib_Device.search('12MHz'));
// LED 0402
searches.push(await eda.lib_Device.search('0402'));

return {
  systemLibrary: sysLib,
  results: searches.map((items) => items.slice(0, 5).map((d) => ({
    name: d.name,
    uuid: d.uuid,
    lcsc: d.otherProperty?.supplierId,
    libraryUuid: d.libraryUuid
  }))
};