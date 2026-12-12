const adminAuth = (req , res , next) => {
    console.log("admin is Getting checked");
    const token = "xyz";
    const isAdminAuthorized = token === "xyz";
    if(!isAdminAuthorized){
        res.status(401).send("Unauthorized Acess");
    }
    else{
        res.send("admin succesfully authorized");
        next();
    }
}

const userAuth = (req ,res, next) => {
    console.log("user is getting checked");
    const token = "xyz";
    const isUserAuthorized = token === "xyaz";
    if(!isUserAuthorized){
        res.status(401).send("user unauthorized");
    }
    else{
        next();
    }
}

module.exports = {
    adminAuth,
    userAuth,
}