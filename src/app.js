const express = require('express');
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");

const {adminAuth , userAuth} = require("./middlewares/auth");

app.use(express.json());

app.post("/signup" ,async (req , res) => {
    const user = new User(req.body);

    try{
        await user.save();
    res.send("user created successfully");
    }
    catch(err){
        res.status(400).send("error savig user :" + err.message);
    }
})


app.get("/user" , async (req , res) => {
    try{
        const userEmail = req.body.email;
        const user = await User.findOne({email : userEmail})
        if(!user){
            res.status(404).send("user not found");
        }
        res.send(user);
    }
    catch(err){
        res.status(400).send("error finding user :" + err.message);
    }
})

app.get("/feed" , async(req , res) => {
    try{
        const users = await User.find();
        if(users.length === 0){
            res.status(404).send("users not found");
        }
        else{
        res.send(users);
        }
    }
    catch(err){
        res.status(400).send("error finding users :" + err.message);
    }

})

app.delete("/user" , async(req , res) => {
    const userId = req.body.userId;
    try{
        const user = await User.findByIdAndDelete(userId);
        res.send("user deleted successfully");
    }
    catch(err){
        res.status(400).send("error deleting user :" + err.message);
    }
})

app.patch("/user" , async(req , res) => {
    const userId = req.body.userId;
    const email = req.body.email;
    const data = req.body;
    try{
        const user = await User.findOneAndUpdate({email : email} , data);
        res.send("user updated successfully");
    }
    catch(err){
        res.status(400).send("error updating user :" + err.message);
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