// Verify the project after waitForReady
await eda.dmt_Project.waitForReady();

const uuids = await eda.dmt_Project.getAllProjectsUuid();
const out = { projectCount: uuids.length };
if (uuids.length > 0) {
  const uuid = uuids[0];
  const brief = await eda.dmt_Project.getProjectInfo(uuid);
  out.uuid = uuid;
  out.brief = brief;
  const current = await eda.dmt_Project.getCurrentProjectInfo();
  out.current = current;
}
return out;