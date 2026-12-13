const express = require('express');
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

const {adminAuth , userAuth} = require("./middlewares/auth");

app.post("/signup" ,async (req , res) => {
    const User = new User({
        firstName : "saumya",
        lastName : "mishra",
        email : "saumyamishra@mail.com",
        password : "saumya@3",
        age : 22,
    })

    try{
        await User.save();
    res.send("user created successfully");
    }
    catch(err){
        res.status(400).send("error savig user :" + err.message);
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