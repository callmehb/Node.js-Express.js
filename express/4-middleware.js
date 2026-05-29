const express = require('express');
const app = express();
const logger = require('./logger');
const authorize = require('./authorize');

// app.use(logger); //. to use across all routes
// app.use('/api',logger); // to use only on specific route
app.use([logger, authorize]); // work in order

app.get('/', /*logger,*/(req,res)=>{
    res.send('Home');
})

app.get('/about', (req,res)=>{
    res.send('About');
})

app.get('/api/products', (req,res)=>{
    res.send('products');
})

app.get('/api/items', (req,res)=>{
    console.log(req.user); // user accesible in the route
    res.send('items');
})

app.listen(8000, ()=>{
    console.log("server is listening on port 8000");
})