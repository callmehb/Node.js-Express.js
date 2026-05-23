const {readFile, writeFile} = require('fs');

console.log('start');
readFile('./folder/first.txt', ("utf8"), (err,result)=>{
    if(err) {
        console.log(err);
        return
    }
    console.log(result); // prints buffer without encoding
    const first = result;
    readFile('./folder/subfolder/second.txt', 'utf8', (err,result)=>{
        if(err) {
            console.log(err);
        }
    const second = result;
    writeFile('./folder/result-async.txt',
        `\nHere is the result ${first}\n${second}`,
        {flag: 'a'}, // set flag to a to append
        (err,result) => {
            if(err){
                console.log(err)
            }
            console.log('done with this task');
        }
    )
    })
})
console.log('starting next task');
// callback hell