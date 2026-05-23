console.log(__dirname);
console.log(__filename);
// console.log(process); // returns a large object

setInterval(()=>{
    console.log("hello")
}, 1000);

setTimeout(()=>{
    console.log("world");
},5000)