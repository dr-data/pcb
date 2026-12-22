// Diagnostic wrapper + component registry for remaining components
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

const sysLib = await eda.lib_LibrariesList.getSystemLibraryUuid();

// Diagnostic wrapper function
async function debugApi(name, fn) {
  const start = Date.now();
  try {
    const result = await fn();
    console.log(name, {
      duration: Date.now() - start,
      type: typeof result,
      isUndefined: result === undefined,
      isNull: result === null,
      isArray: Array.isArray(result),
      result
    });
    return result;
  } catch (error) {
    console.error(name, {
      name: error?.name,
      message: error?.message,
      stack: error?.stack,
      cause: error?.cause,
      raw: String(error),
      properties: error ? Object.getOwnPropertyNames(error) : []
    });
    throw error;
  }
}

// Component registry
const registry = {
  components: [],
  verified: [],
  failed: [],
};

const names = [
  'ASMD1206-075',
  'X322512MSB4SI',
  'NCD0402R1',
  'TS-1088-AR02016',
  'HX PZ2.54-1X4P ZZ',
];

for (let i = 0; i < names.length; i++) {
  const name = names[i];
  const x = 600 + i * 100;
  const y = 100;
  
  try {
    const res = await debugApi(`add_${name}`, async () => {
      return await eda.sch_SourcePrimitiveComponent.add({
        projectId,
        schematicName: sch.name,
        pageName: page.name,
        libraryUuid: sysLib,
        name,
        x,
        y,
      });
    });
    
    // Record in registry
    registry.components.push({
      name,
      manufacturerPartNumber: name,
      lcscId: null,
      deviceUuid: null,
      libraryUuid: sysLib,
      verified: res.ok === true,
      lastVerified: Date.now(),
    });
    
    if (res.ok === true) {
      registry.verified.push({
        name,
        primitiveId: res.value?.primitiveId,
        designator: res.value?.designator,
      });
    } else {
      registry.failed.push({
        name,
        error: res.error?.code,
        message: res.error?.message,
      });
    }
  } catch (e) {
    registry.failed.push({
      name,
      error: String(e),
      code: e?.code,
    });
  }
}

return { projectId, schName: sch.name, pageName: page.name, sysLib, registry };