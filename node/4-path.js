const path = require('path');

// provides the platform specific path segement seperator
console.log(path.sep);

const filePath = path.join('/folder','subfolder','text.txt');
console.log(filePath);

const base = path.basename(filePath);
console.log(base);

// absolute path
const absPath = path.join(__dirname, 'folder','subfolder','text.txt');

// cleaner way
const absolutePath = path.resolve('folder', 'subfolder', 'text.txt');
console.log(absolute);
