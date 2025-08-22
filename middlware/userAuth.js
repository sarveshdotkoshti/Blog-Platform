const jwt = require('jsonwebtoken');


 function authMiddleware (req, res, next) {
    const token =  req.cookies?.token;
    if (!token) return res.status(401).json('Access Denied');

    try {
        const verified = jwt.verify(token, 'yourSecretKey');

        if(!verified){ res.json("login to access protected routes"); }
        
        req.user = verified;
        next();
    } catch (err) {
        res.status(400).send('Invalid token');
    }
};


module.exports = {authMiddleware};