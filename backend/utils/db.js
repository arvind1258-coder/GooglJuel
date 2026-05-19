const fs = require('fs');
const path = require('path');

const getData = (filename) => {
  const filePath = path.join(__dirname, '..', 'data', `${filename}.json`);
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, JSON.stringify([]));
    return [];
  }
  const data = fs.readFileSync(filePath);
  return JSON.parse(data);
};

const saveData = (filename, data) => {
  const filePath = path.join(__dirname, '..', 'data', `${filename}.json`);
  fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
};

module.exports = { getData, saveData };
