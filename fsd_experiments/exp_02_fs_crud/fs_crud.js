// Experiment 2: Perform CRUD operations on files using the built-in fs module
const fs = require('fs');
const path = require('path');

const demoDir = path.join(__dirname, 'sample_data');
const filePath = path.join(demoDir, 'notes.txt');
const renamedPath = path.join(demoDir, 'updated_notes.txt');

try {
  // Ensure directory exists
  if (!fs.existsSync(demoDir)) {
    fs.mkdirSync(demoDir, { recursive: true });
  }

  // 1. CREATE
  fs.writeFileSync(filePath, 'Line 1: Hello from Node.js fs module!\n', 'utf-8');
  console.log('CREATE: File created successfully ->', path.basename(filePath));

  // 2. READ
  const initialContent = fs.readFileSync(filePath, 'utf-8');
  console.log('READ (initial):\n' + initialContent.trim());

  // 3. UPDATE (Append)
  fs.appendFileSync(filePath, 'Line 2: This line was appended during UPDATE.\n', 'utf-8');
  const updatedContent = fs.readFileSync(filePath, 'utf-8');
  console.log('UPDATE & READ (after append):\n' + updatedContent.trim());

  // 4. RENAME
  fs.renameSync(filePath, renamedPath);
  console.log('RENAME: File renamed to ->', path.basename(renamedPath));

  // 5. DELETE
  fs.unlinkSync(renamedPath);
  console.log('DELETE: File deleted successfully ->', path.basename(renamedPath));

  // Clean up empty folder
  fs.rmdirSync(demoDir);
  console.log('CLEANUP: Removed temporary folder.');
} catch (error) {
  console.error('File operation error:', error.message);
}
