console.log('Express Tutorial');
const http = require('http');
const {readFileSync} = require('fs');

// get all files
const homePage = readFileSync('./navbar-app/index.html');
const homeStyle = readFileSync('./navbar-app/style.css');
const homeImage = readFileSync('./navbar-app/logo.svg');
const homeLogic = readFileSync('./navbar-app/browser-app.js');

const server = http.createServer((req,res)=>{
    console.log('user hit the server');
    console.log(req.method);
    const url = req.url;
    console.log(req.url); // resource name user is trying to access
    // home page
    if(url === '/'){
        res.writeHead(200, {'content-type':'text/html'}); // text/plain - treats as a text
        res.write(homePage); // pass in the body
        res.end(); // always need to end the communication
    }
    // about page
    else if(url === '/about.html'){
        console.log(req.url);
        res.writeHead(200, {'content-type':'text/html'});
        res.write('<h1>about page<h1>');
        res.end();
    }
    // style.css
    else if(url === '/style.css'){
        res.writeHead(200, {'content-type':'text/css'});
        res.write(homeStyle);
        res.end();
    }
    // logo.svg
    else if(url === '/logo.svg'){
        res.writeHead(200, {'content-type':'image/svg+xml'});
        res.write(homeImage);
        res.end();
    }
    // browser-app.js
    else if(url === '/browser-app.js'){
        res.writeHead(200, {'content-type':'text/javascript'});
        res.write(homeLogic);
        res.end();
    }
    // 404 
    else{
        res.writeHead(404, {'content-type': 'text/html'});
        res.write('<h1>Page not found</h1>');
        res.end();
    }
});

server.listen(8000);