// Wire schematic with proper horizontal/vertical coordinates
const projectId = (await eda.dmt_Project.getCurrentProjectInfo()).uuid;
const schematics = await eda.dmt_Schematic.getAllSchematicsInfo();

let sch = null;
for (const s of schematics) {
  if (s.name === 'Schematic1') {
    sch = s;
    break;
  }
}

if (!sch) {
  return { error: 'Schematic1 not found' };
}

let page = null;
if (sch && sch.page && sch.page.length > 0) {
  page = sch.page[0];
}

if (!page) {
  return { error: 'No page in Schematic1' };
}

const results = [];

// Wire CH32V203 USB pins to TYPE-C using horizontal/vertical segments
// CH32V203 PA12/USB1DP (pin 33) at x: 225, y: 125
// CH32V203 PA11/USB1DM (pin 32) at x: 225, y: 115
// TYPE-C DP1 (pin A6) at x: 465, y: 145
// TYPE-C DN1 (pin A7) at x: 465, y: 135

try {
  // Wire USB DP1 to CH32V203 PA12/USB1DP using horizontal segment
  // From TYPE-C DP1 (465, 145) to CH32V203 PA12 (225, 125)
  // Use horizontal segment: [465, 145, 225, 145] then vertical: [225, 145, 225, 125]
  const res1 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[465, 145, 225, 145], [225, 145, 225, 125]],
    net: 'USB_DP1',
  });
  results.push({ name: 'USB_DP1', ok: res1.ok, primitiveId: res1.value ? res1.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'USB_DP1', error: String(e), code: e && e.code });
}

try {
  // Wire USB DN1 to CH32V203 PA11/USB1DM using horizontal/vertical segments
  // From TYPE-C DN1 (465, 135) to CH32V203 PA11 (225, 115)
  // Use horizontal segment: [465, 135, 225, 135] then vertical: [225, 135, 225, 115]
  const res2 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[465, 135, 225, 135], [225, 135, 225, 115]],
    net: 'USB_DN1',
  });
  results.push({ name: 'USB_DN1', ok: res2.ok, primitiveId: res2.value ? res2.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'USB_DN1', error: String(e), code: e && e.code });
}

// Wire CH32V203 I2C pins to HT16K33 using horizontal/vertical segments
// CH32V203 PA13/SWDIO (pin 36) at x: 225, y: 135
// CH32V203 PA14/SWCLK (pin 37) at x: 175, y: 250
// HT16K33 SDA (pin 27) at x: 290, y: 160
// HT16K33 SCL (pin 26) at x: 290, y: 150

try {
  // Wire SDA to CH32V203 PA13/SWDIO using horizontal/vertical segments
  // From HT16K33 SDA (290, 160) to CH32V203 PA13 (225, 135)
  // Use horizontal segment: [290, 160, 225, 160] then vertical: [225, 160, 225, 135]
  const res3 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[290, 160, 225, 160], [225, 160, 225, 135]],
    net: 'I2C_SDA',
  });
  results.push({ name: 'I2C_SDA', ok: res3.ok, primitiveId: res3.value ? res3.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'I2C_SDA', error: String(e), code: e && e.code });
}

try {
  // Wire SCL to CH32V203 PA14/SWCLK using horizontal/vertical segments
  // From HT16K33 SCL (290, 150) to CH32V203 PA14 (175, 250)
  // Use horizontal segment: [290, 150, 175, 150] then vertical: [175, 150, 175, 250]
  const res4 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[290, 150, 175, 150], [175, 150, 175, 250]],
    net: 'I2C_SCL',
  });
  results.push({ name: 'I2C_SCL', ok: res4.ok, primitiveId: res4.value ? res4.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'I2C_SCL', error: String(e), code: e && e.code });
}

// Wire CH32V203 SPI pins to LSM6DS3 using horizontal/vertical segments
// CH32V203 PA0/WKUP/ADC0 (pin 10) at x: -25, y: 65
// CH32V203 PA1/WKUP/ADC1 (pin 11) at x: -25, y: 55
// LSM6DS3 SDO/SA0 (pin 1) at x: 245, y: 130
// LSM6DS3 SDx (pin 2) at x: 245, y: 120
// LSM6DS3 SCx (pin 3) at x: 245, y: 110

try {
  // Wire SDO/SA0 to CH32V203 PA0 using horizontal/vertical segments
  // From LSM6DS3 SDO/SA0 (245, 130) to CH32V203 PA0 (-25, 65)
  // Use horizontal segment: [245, 130, -25, 130] then vertical: [-25, 130, -25, 65]
  const res5 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[245, 130, -25, 130], [-25, 130, -25, 65]],
    net: 'SPI_SDO',
  });
  results.push({ name: 'SPI_SDO', ok: res5.ok, primitiveId: res5.value ? res5.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'SPI_SDO', error: String(e), code: e && e.code });
}

try {
  // Wire SDx to CH32V203 PA1 using horizontal/vertical segments
  // From LSM6DS3 SDx (245, 120) to CH32V203 PA1 (-25, 55)
  // Use horizontal segment: [245, 120, -25, 120] then vertical: [-25, 120, -25, 55]
  const res6 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[245, 120, -25, 120], [-25, 120, -25, 55]],
    net: 'SPI_SDx',
  });
  results.push({ name: 'SPI_SDx', ok: res6.ok, primitiveId: res6.value ? res6.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'SPI_SDx', error: String(e), code: e && e.code });
}

try {
  // Wire SCx to CH32V203 PA2 using horizontal/vertical segments
  // From LSM6DS3 SCx (245, 110) to CH32V203 PA2 (-25, 45)
  // Use horizontal segment: [245, 110, -25, 110] then vertical: [-25, 110, -25, 45]
  const res7 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[245, 110, -25, 110], [-25, 110, -25, 45]],
    net: 'SPI_SCx',
  });
  results.push({ name: 'SPI_SCx', ok: res7.ok, primitiveId: res7.value ? res7.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'SPI_SCx', error: String(e), code: e && e.code });
}

// Wire power connections using horizontal/vertical segments
// ME6211 VIN (pin 1) at x: 350, y: 110
// ME6211 VOUT (pin 5) at x: 450, y: 110
// TYPE-C VBUS (pin A4B9) at x: 465, y: 165
// CH32V203 VDDA (pin 9) at x: -25, y: 75

try {
  // Wire VBUS to ME6211 VIN using horizontal/vertical segments
  // From TYPE-C VBUS (465, 165) to ME6211 VIN (350, 110)
  // Use horizontal segment: [465, 165, 350, 165] then vertical: [350, 165, 350, 110]
  const res8 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[465, 165, 350, 165], [350, 165, 350, 110]],
    net: 'VBUS',
  });
  results.push({ name: 'VBUS', ok: res8.ok, primitiveId: res8.value ? res8.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'VBUS', error: String(e), code: e && e.code });
}

try {
  // Wire ME6211 VOUT to CH32V203 VDDA using horizontal/vertical segments
  // From ME6211 VOUT (450, 110) to CH32V203 VDDA (-25, 75)
  // Use horizontal segment: [450, 110, -25, 110] then vertical: [-25, 110, -25, 75]
  const res9 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[450, 110, -25, 110], [-25, 110, -25, 75]],
    net: 'VDDA',
  });
  results.push({ name: 'VDDA', ok: res9.ok, primitiveId: res9.value ? res9.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'VDDA', error: String(e), code: e && e.code });
}

// Wire SWD header to CH32V203 SWD pins using horizontal/vertical segments
// HX PZ2.54-1X4P ZZ pin 1 at x: 980, y: 115
// HX PZ2.54-1X4P ZZ pin 2 at x: 980, y: 105
// CH32V203 PA13/SWDIO (pin 36) at x: 225, y: 135
// CH32V203 PA14/SWCLK (pin 37) at x: 175, y: 250

try {
  // Wire SWDIO to CH32V203 PA13 using horizontal/vertical segments
  // From HX PZ2.54-1X4P ZZ pin 1 (980, 115) to CH32V203 PA13 (225, 135)
  // Use horizontal segment: [980, 115, 225, 115] then vertical: [225, 115, 225, 135]
  const res10 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[980, 115, 225, 115], [225, 115, 225, 135]],
    net: 'SWDIO',
  });
  results.push({ name: 'SWDIO', ok: res10.ok, primitiveId: res10.value ? res10.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'SWDIO', error: String(e), code: e && e.code });
}

try {
  // Wire SWCLK to CH32V203 PA14 using horizontal/vertical segments
  // From HX PZ2.54-1X4P ZZ pin 2 (980, 105) to CH32V203 PA14 (175, 250)
  // Use horizontal segment: [980, 105, 175, 105] then vertical: [175, 105, 175, 250]
  const res11 = await eda.sch_SourcePrimitiveWire.add({
    projectId,
    schematicName: sch.name,
    pageName: page.name,
    line: [[980, 105, 175, 105], [175, 105, 175, 250]],
    net: 'SWCLK',
  });
  results.push({ name: 'SWCLK', ok: res11.ok, primitiveId: res11.value ? res11.value.primitiveId : null });
} catch (e) {
  results.push({ name: 'SWCLK', error: String(e), code: e && e.code });
}

return { projectId, schName: sch.name, pageName: page.name, results };