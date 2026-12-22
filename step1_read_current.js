// Read current project info (project already open)
const current = await eda.dmt_Project.getCurrentProjectInfo();
return current;