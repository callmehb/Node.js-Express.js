const { readFile } = require('fs');

console.log('started first task');

//check file path
// read File is asynchronous
//event loop will offload it,, in this case to a file system

readFile('./folder/first.txt', 'utf8', (error, result)=>{
    if(error){
        console.log(error);
        return;
    }
    console.log(result);
    console.log('completed the first task');
})

console.log('starting next task');