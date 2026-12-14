const mongoose = require("mongoose");
const validator = require("validator");

const userSchema = new mongoose.Schema({
    firstName:{
        type : String,
        required : true,
        minLength : 4,
        maxLength : 20,
    },
    lastName : {
        type : String,
    },
    email : {
        type : String,
        required : true,
        unique : true,
        trim : true,
        lowercase : true,
        validate(value){
            if(!validator.isEmail(value)){
                throw new Error("invalid email");
            }
        }
    },
    contact : {
        type : Number,
        required : true,
        minLength : 10,
        maxLength : 10,
        unique : true,
    },
    password : {
        type : String,
        required : true,
        validate(value){
            if(!validator.isStrongPassword(value)){
                throw new Error("password must be strong");
            }
        }
    },
    age :{
        type : Number,
    },
    gender : {
        type : String,
        validate(value){
            if(value !== "male" && value !== "female" && value !== "other"){
                throw new Error("gender must be male , female or other");
            }
        }
    },
    about : {
        type : String,
        default : "Hey there! I am using DevTinder",
    },
    skills : {
        type : [String],
    }

},
{
    timestamps : true,
})

module.exports = mongoose.model("User" , userSchema);