// Minimal createProject test with diagnostics
const friendlyName = '提示符徽章';
const projectName = 'prompter-badge';

const uuid = await eda.dmt_Project.createProject(
  friendlyName,
  projectName,
  undefined,
  undefined,
  '32x8 red LED dot-matrix prompter badge',
  undefined,
  'eprj3'
);

const brief = await eda.dmt_Project.getProjectInfo(uuid);
return {
  uuid: uuid,
  brief: brief,
  uuidDefined: !!uuid
};