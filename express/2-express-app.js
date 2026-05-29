const express = require('express');
const path = require('path');

const app = express(); // to get our server instance
const PORT= 8000;

//setup static and middleware
app.use(express.static('./public')); // could be navbar-app but public is convention

// app.get('/', (req,res)=> {
//     console.log('user hit the resource');
//     res.status(200).sendFile(path.resolve(__dirname,'./navbar-app/index.html')); // absolute path. 
// Can also be added in static assets. index.html serves as root automatically.
// })

app.get('/about.html', (req,res)=> {
    res.send('About page');
})// no need to for content-type

app.use((req,res)=> {
    res.status(404).send('<h1>resource not found</h1>');
}) // covers all http verbs, handles all resources 

app.listen(PORT, ()=> {
    console.log(`server is listening on port ${PORT}`)
})