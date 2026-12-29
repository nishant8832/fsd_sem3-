/**
 * Experiment 2: Perform CRUD operations on files using fs module
 */

const fs = require('fs');
const path = require('path');

const filePath = path.join(__dirname, 'exp2_notes.txt');
const renamedPath = path.join(__dirname, 'exp2_notes_renamed.txt');

try {
  // CREATE
  fs.writeFileSync(filePath, 'Line 1: File created using Node.js fs module.\n', 'utf-8');
  console.log('CREATE: Created', path.basename(filePath));

  // READ
  console.log('READ (initial):\n' + fs.readFileSync(filePath, 'utf-8').trim());

  // UPDATE (Append)
  fs.appendFileSync(filePath, 'Line 2: Appended during UPDATE operation.\n', 'utf-8');
  console.log('UPDATE & READ:\n' + fs.readFileSync(filePath, 'utf-8').trim());

  // RENAME
  fs.renameSync(filePath, renamedPath);
  console.log('RENAME: Renamed to', path.basename(renamedPath));

  // DELETE
  fs.unlinkSync(renamedPath);
  console.log('DELETE: Deleted', path.basename(renamedPath));
} catch (err) {
  console.error('Error:', err.message);
}
