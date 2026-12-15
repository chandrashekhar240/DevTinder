const express = require('express');
const connectDB = require("./config/database");
const app = express();
const User = require("./models/user");
const {validateUser} = require("./utils/validation");
const bcrypt = require("bcrypt");

const {adminAuth , userAuth} = require("./middlewares/auth");

app.use(express.json());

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

app.patch("/user/:userId" , async(req , res) => {
    const userId = req.params?.userId;
    const data = req.body;

    try{
        const ALLOWED_UPDATES = ["skills" , "about" , "age"];
        const isUpdateAllowed = Object.keys(data).every((key) => ALLOWED_UPDATES.includes(key));
        if(!isUpdateAllowed){
            throw new Error("invalid updates");
        }
        const user = await User.findOneAndUpdate({ _id: userId }, data, { runValidators: true });
        res.send("user updated successfully");
    }
    catch(err){
        res.status(400).send("error updating user :" + err.message);
    }
})

app.post("/login" , async(req , res) => {
    try{
    const {email , password} = req.body;

    const user = await User.findOne({email : email});
    if(!user){
        throw new Error("INVALID CREDENTIALS");
    }
    const isPasswordValid = await bcrypt.compare(password , user.password);
    if(!isPasswordValid){
        throw new Error("INVALID CREDENTIALS");
    }
    res.send("login successful!!!");
}
catch(err){
    res.status(400).send("ERROR :" + err.message);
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