const http = require('http')

const server = http.createServer((req,res)=>{ // event loop is waiting for request to come in and it will then execute the call back
    console.log('request event');
    res.end('Hello World');
})

// listen is asynchronous
server.listen(3000, ()=>{
    console.log('Server is listening on port: 3000....');
})