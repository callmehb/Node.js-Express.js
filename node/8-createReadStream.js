// const {readFileSync, writeFileSync} = require('fs');

// console.log('start');
// const first = readFileSync('./folder/first.txt', 'utf8'); // utf8 one of encoding option
// const second = readFileSync('./folder/subfolder/second.txt', 'utf8');

// writeFileSync('./folder/result-sync.txt',
//     `\nHere is the result ${first}\n${second}`,
//     {flag: 'a'} // set flag to a to append
// )

// console.log('done with this task');
// console.log('starting with next one');

// ** variables won't be good enough when file sizes exceed the variables capacity **

// to create big.txt
// const { writeFileSync } = require('fs');
// for (let i = 0; i < 10000; i++){
//     writeFileSync('./folder/subfolder/big.txt', `hellow world ${i}\n`, { flag: 'a'})
// }

const { createReadStream } = require('fs');

const stream = createReadStream('./folder/subfolder/big.txt')

//default 64kb
// last buffer - remainder
// highWaterMark - control buffer size
// const stream = createReadStream('./folder/subfolder/big.txt', { highWaterMark: 90000 })
// const stream = createReadStream('../folder/subfolder/big.txt', {encoding: 'utf8'})

stream.on('data', (result)=> { // data event
    console.log(result);
})

stream.on('error', (err)=> { // error event
    console.log(err);
})