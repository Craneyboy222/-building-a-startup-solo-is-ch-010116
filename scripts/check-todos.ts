const fs = require('fs');
const path = require('path');

const walkSync = (dir, filelist = []) => {
  fs.readdirSync(dir).forEach(file => {
    const filePath = path.join(dir, file);
    if (fs.statSync(filePath).isDirectory()) {
      filelist = walkSync(filePath, filelist);
    } else {
      filelist.push(filePath);
    }
  });
  return filelist;
};

const files = walkSync('./src');
let hasTodos = false;

files.forEach(file => {
  const content = fs.readFileSync(file, 'utf-8');
  if (content.includes('TODO')) {
    console.error(`TODO found in ${file}`);
    hasTodos = true;
  }
});

if (hasTodos) {
  process.exit(1);
} else {
  console.log('No TODOs found');
}