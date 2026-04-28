const http = require('http');

const server = http.createServer((req,res)=>{
    res.setHeader('Content-Type', 'text/html'); // tells the browser to interpret the response as HTM

    console.log(req);

    if(req.url === '/'){
        res.write('Welcome to our home page');
        res.end();
    } else if(req.url === '/about'){
        res.end('Here is our about page')
    } else {
        res.end(`
        <h1>Oops!</h1>
        <p>We can't seem to find the page you are looking for</p>
        <a href="/">back home</a>
        `
    )
    }
})

server.listen(3000);
// http://localhost:3000