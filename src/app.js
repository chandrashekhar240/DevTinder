const express = require('express');
const app = express();

const {adminAuth , userAuth} = require("./middlewares/auth");

app.use("/admin" , adminAuth);

app.get("/user" , (req , res , next) => {
    throw new Error("xyzx");
    res.send("hello user")
})

app.use("/" , (err , req ,res , next) => {
    if(err){
        res.status(500).send("opps an error occured");
    }
})

app.listen(3000 , () => {
    console.log("server is running on port 3000");
})