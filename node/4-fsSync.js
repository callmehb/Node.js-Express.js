const {readFileSync, writeFileSync} = require('fs');

console.log('start');

const first = readFileSync('./folder/first.txt', 'utf8'); // utf8 one of encoding option
const second = readFileSync('./folder/subfolder/second.txt', 'utf8');

writeFileSync('./folder/result-sync.txt',
    `\nHere is the result ${first}\n${second}`,
    {flag: 'a'} // set flag to a to append
)

console.log('done with this task');
console.log('starting with next one');