const express = require("express");
const {validateUser} = require("../utils/validation");
const bcrypt = require("bcrypt");
const User = require("../models/user");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");

const authRouter = express.Router();
authRouter.post("/signup" ,async (req , res) => {
    try{

        validateUser(req);

        const {firstName , lastName , email , contact , password} = req.body;

        const passwordHash = await bcrypt.hash(password , 10);

        const user = new User({
            firstName : firstName,
            lastName : lastName,
            email : email,
            contact : contact,
            password : passwordHash
        });
        await user.save();
    res.send("user created successfully");
    }
    catch(err){
        res.status(400).send("ERROR :" + err.message);
    }
})

authRouter.post("/login" , async(req , res) => {
    try{
    const {email , password} = req.body;

    const user = await User.findOne({email : email});
    if(!user){
        throw new Error("INVALID CREDENTIALS");
    }
    const isPasswordValid = await user.validatePassword(password);
    if(!isPasswordValid){
        throw new Error("INVALID CREDENTIALS");
    }
    else{
       const token = await user.getJWT();
        res.cookie("token" , token , {
            expires : new Date(Date.now() + 8 * 360000)
        }); 
        res.send("login successful!!!");
    }
}
catch(err){
    res.status(400).send("ERROR :" + err.message);
}
})

authRouter.post("/logout" , async(req , res) => {
    res.cookie("token" , null , {
        expires : new Date(Date.now())
    })
    res.send("logout successfull");
})
module.exports = authRouter;