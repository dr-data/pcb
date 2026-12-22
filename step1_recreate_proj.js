// Re-create the project in half-offline mode (user-opened session)
const friendlyName = '提示符徽章';
const projectName = 'prompter-badge';
const description = '32x8 red LED dot-matrix prompter badge with CH32V203, HT16K33A, LSM6DS3TR-C';

// In half-offline mode, fileFormat is effective, so pass eprj3
const uuid = await eda.dmt_Project.createProject(
  friendlyName,
  projectName,
  undefined, // team, empty means personal
  undefined, // folder, empty means root
  description,
  undefined, // collaboration mode
  'eprj3'    // file format (effective in half-offline)
);

if (!uuid) {
  throw new Error('createProject failed: uuid is undefined');
}

await eda.dmt_Project.openProject(uuid);
await eda.dmt_Project.waitForReady();

// Create schematic, page, pcb, board explicitly
const schUuid = await eda.dmt_Schematic.createSchematic();
const pageUuid = await eda.dmt_Schematic.createSchematicPage(schUuid);
const pcbUuid = await eda.dmt_Pcb.createPcb();
const boardName = await eda.dmt_Board.createBoard(schUuid, pcbUuid);
await eda.dmt_Project.waitForReady();

// Read back current project info to confirm
const current = await eda.dmt_Project.getCurrentProjectInfo();

return { uuid, board: boardName, schematic: schUuid, page: pageUuid, pcb: pcbUuid, current };