const express = require('express');
const app = express();

const {adminAuth , userAuth} = require("./middlewares/auth");

app.use("/admin" , adminAuth);

app.get("/user/data" ,userAuth, (req,res,next) => {
    res.send("user data send");
})

app.post("/user/login" , (req ,res) =>{
    res.send("user logged in successfully")
})

app.get("/admin/getAllData" , (req , res) => {
    res.send("all data sent");
})

app.listen(3000 , () => {
    console.log("server is running on port 3000");
})