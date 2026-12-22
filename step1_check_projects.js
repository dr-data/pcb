// Check if the project still exists in the database
const uuids = await eda.dmt_Project.getAllProjectsUuid();
return { projectCount: uuids.length, uuids };