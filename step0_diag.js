// Diagnostic: environment + existing projects
const out = {};
out.isClient = eda.sys_Environment.isClient();
out.isHalfOfflineMode = eda.sys_Environment.isHalfOfflineMode();
out.version = eda.sys_Environment.getEditorCurrentVersion();
out.projectCount = (await eda.dmt_Project.getAllProjectsUuid()).length;
out.projectPaths = await eda.sys_FileSystem.getProjectsPaths();
out.systemLib = await eda.lib_LibrariesList.getSystemLibraryUuid();
return out;