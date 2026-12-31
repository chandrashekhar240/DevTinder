const express = require('express');
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const {validateUser} = require("./utils/validation");
const bcrypt = require("bcrypt");
const cookieParser = require("cookie-parser");
const jwt = require("jsonwebtoken");
const {userAuth} = require("./middlewares/auth");

app.use(express.json());
app.use(cookieParser());

app.post("/signup" ,async (req , res) => {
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

app.post("/login" , async(req , res) => {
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

app.get("/profile" ,userAuth, async(req , res) => {
    try{
    const user = req.user;
    res.send(user);
    }catch(err){
        res.status(400).send("ERROR :"+err.message) 
    }
})

connectDB().then(() => {
    console.log("database connected successfully");
    app.listen(3000 , () => {
    console.log("server is running on port 3000");
})
})


.catch((err) => {
    console.log(err);
    console.log("database connection failed");
})