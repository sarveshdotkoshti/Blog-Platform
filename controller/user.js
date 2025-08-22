const User = require("../model/user.js")

async function createUser(req,res) {
    const userEmail = await User.findOne({email : req.body.email });
    if(!userEmail){
        const userName = await User.findOne({username : req.body.username });
        if(userName){
            res.json("this username is already taken");
        }
        const newUser = await User.create({
        username : req.body.username,
        password : req.body.password,
        email : req.body.email,
        });   
        res.json(newUser);        
    }
    else{
        res.json("this email id already exists");
    }
    
}

async function getUser(req,res) {
    const user = await User.findOne({email : req.user.email }) ;
    res.json(user);
}

module.exports = {createUser, getUser}  