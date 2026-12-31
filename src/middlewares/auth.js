const jwt = require("jsonwebtoken");
const User = require("../models/user");
const userAuth = async (req ,res, next) => {
    try{
        const {token} = req.cookies;
        if(!token){
            throw new Error("token is not valid!!!")
        }
        const decodeObj = await jwt.verify(token , "DEVTINDER_SECRET_KEY" , {
        })
        const{userId} = decodeObj;
        const user = await User.findById(userId);
        if(!user){
            throw new Error("User not Found");
        }
        req.user = user;
        next();
    }
    catch(err){
        res.status(404).send("ERROR :" + err.message);
    }
}

module.exports = { 
    userAuth,
}