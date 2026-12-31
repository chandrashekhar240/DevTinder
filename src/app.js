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

const authRouter = require("./routes/auth")
const profileRouter = require("./routes/profile")
const requestRouter = require("./routes/request")

app.use("/", authRouter);
app.use("/" , profileRouter);
app.use("/", requestRouter);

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