const express = require('express');
const app = express();
const {products} = require('./data')

app.get('/', (req,res)=>{
    // res.status(200).json(products);
    res.status(200).send('<h1>Home Page</h1><a href="/api/products">products</a>');
})

app.get('/api/products', (req,res)=>{
    const newProducts = products.map((product)=>{
        const {id, name, image} = product;
        return {id, name, image};
    })
    res.json(newProducts) // selective data 
    // res.json(products);
})

// app.get('/api/products/1', (req,res)=>{
//     const singleProduct = products.find((product)=> product.id === 1);
//     res.json(singleProduct);
// }) // harcoded approach 

//using route parameter
app.get('/api/products/:productID', (req,res)=>{
    console.log(req);
    console.log(req.params); // always a string
    const {productID} = req.params;
    const singleProduct = products.find((product)=> product.id === Number(productID));

    if(!singleProduct){
        return res.status(404).send('product does not exist');
    }
    console.log(singleProduct);
    res.json(singleProduct);
})

// nested route parameter
app.get('/api/products/:productID/reviews/:reviewID', (req,res)=>{
    console.log(req.params);
    const {productID, reviewID} = req.params;
    res.send(`Product : ${productID} - <br> Review ${reviewID}`);
})

// query parameters
// http://localhost:8000/api/v1/query?search=a&limit=2
app.get('/api/v1/query', (req, res)=> {
    console.log(req.query);
    const {search, limit} = req.query;
    let sortedProducts = [...products];

    if (search) {
        sortedProducts = sortedProducts.filter((product)=>{
            return product.name.startsWith(search);
        })
    }

    if(limit){
        sortedProducts = sortedProducts.slice(0,Number(limit));
    }

    if (sortedProducts.length < 1){
        // res.status(200).send('no products matched your search');
        res.status(200).json({success:true, data: []});
    }
    res.status(200).json(sortedProducts);
    res.send('hello world');
})


app.listen(8000, ()=>{
    console.log('server is listening at port 8000');
})