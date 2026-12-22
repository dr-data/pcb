// Create project only, with explicit diagnostics
const friendlyName = '提示符徽章';
const projectName = 'prompter-badge';

let uuid;
try {
  uuid = await eda.dmt_Project.createProject(
    friendlyName,
    projectName,
    undefined,
    undefined,
    '32x8 red LED dot-matrix prompter badge',
    undefined,
    'eprj3'
  );
} catch (e) {
  return { error: String(e), message: e && e.message };
}

if (!uuid) {
  return { fail: 'uuid undefined', message: 'createProject returned undefined' };
}

const brief = await eda.dmt_Project.getProjectInfo(uuid);
return { uuid, brief, ok: true };