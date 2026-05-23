const http = require('http');

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/html')

    if(req.url === '/'){
        res.end('Welcome to Home Page');
    }
    else if(req.url === '/about'){
        res.end('About Page');
        // blocking code that will block other users
        for(let i=0; i<=1000;i++){ 
            for(let j=0; j<=1000;i++){

            }
        }
    }
    else{
        res.end(
            `Error page does not exist. <br> <a href='/'>return to home page</a>`
        );
    }
})

server.listen(3000, ()=>{
    console.log('server is listening at port 3000');
})