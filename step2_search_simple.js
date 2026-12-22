// Simple device search for key components
const results = [];

// Main controller CH32V203
const ch32 = await eda.lib_Device.search('CH32V203');
results.push({ tag: 'CH32V203', items: ch32.slice(0, 3).map((d) => ({ name: d.name, uuid: d.uuid })) });

// LED driver HT16K33
const ht16 = await eda.lib_Device.search('HT16K33');
results.push({ tag: 'HT16K33', items: ht16.slice(0, 3).map((d) => ({ name: d.name, uuid: d.uuid })) });

// IMU LSM6DS3
const lsm6 = await eda.lib_Device.search('LSM6DS3');
results.push({ tag: 'LSM6DS3', items: lsm6.slice(0, 3).map((d) => ({ name: d.name, uuid: d.uuid })) });

// LDO ME6211
const me6211 = await eda.lib_Device.search('ME6211');
results.push({ tag: 'ME6211', items: me6211.slice(0, 3).map((d) => ({ name: d.name, uuid: d.uuid })) });

return results;