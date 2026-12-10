const express = require('express');
const app = express();
app.use("/test",(req , res) => {
    res.send("hello world from test route");
})
app.use((req , res) => {
    res.send("hello world from default route(/)");
})

app.listen(3000 , () => {
    console.log("server is running on port 3000");
})