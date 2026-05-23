const { readFile, writeFile } = require('fs');
const util = require('util');

// const getText = (path) => {
//     return new Promise((resolve, reject) => {
//         readFile(path, 'utf8', (error, data) => {
//             if (error) {
//                 reject(error);
//             }
//             resolve(data);
//         })
//     })
// }

// getText('./folder/first.txt')
// .then(result => console.log(result))
// .catch((err)=> console.log(err));

// const start = async() => {
//     try {
//         const first = await getText('./folder/first.txt');
//         const second = await getText('./folder/subfolder/second.txt');
//         console.log(first);
//         console.log(second);
//     } catch (error) {
//         console.log(error);
//     }
    
// }

// start();

const readFilePromise = util.promisify(readFile);
const wroteFilePromise = util.promisify(writeFile);

const start = async() => {
    try {
        const first = await readFilePromise('./folder/first.txt', 'utf8');
        const second = await readFilePromise('./folder/subfolder/second.txt', 'utf8');
        console.log(first, second);
    } catch (error) {
        console.log(error);
    }
}

start();