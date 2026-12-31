const validators = require("validator");


const validateUser = (req) => {
const {email , firstName , lastName , password} = req.body;

if(!firstName || !lastName){
    throw new Error("firstName and lastName are required");
}
if(!validators.isEmail(email)){
    throw new Error("invalid email");
}
if(!validators.isStrongPassword(password)){
    throw new Error("password must be strong");
}
}

const validateEditProfileData = (req) => {
    const allowedFields = ["firstName" , "lastName" , "email" , "about" , "skills"];
    const isEditAllowed =  Object.keys(req.body).every((field) => allowedEditFields.include(fields))
    return isEditAllowed;
}
module.exports = {validateUser};
module.exports = {validateEditProfileData};