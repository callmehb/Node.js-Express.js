const authorize = (req,res,next) => {
    const { user } = req.query;
    if(user === 'john'){
        req.user = {name:'john', id:3} // attached to request object and can be used in any of the routes
        next();
    } 
    else {
        res.status(401).send('unauthorized');
    }
    console.log('authorize');
    next();
}

module.exports = authorize;