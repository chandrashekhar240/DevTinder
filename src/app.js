const express = require('express');
const app = express();

app.get("/test" , (req , res) => {
    res.send("hello world from test route");
})

app.post("/user" , (req , res) => {
    console.log(req.body);
    res.send("data saved to database successfuly");
})

app.delete("/user" , (req , res) => {
    res.send("data deleted from database successfuly");
})


app.listen(3000 , () => {
    console.log("server is running on port 3000");
})