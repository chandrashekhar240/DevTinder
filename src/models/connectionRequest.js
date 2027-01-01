const mongoose = require("mongoose");
const { applyTimestamps } = require("./user");

const connectionRequestSchema = new mongoose.Schema(
    {
        fromUserId : {
            type : mongoose.Schema.Types.ObjectId,
            required : true,
            unique : true,
        },
        toUserId : {
            type : mongoose.Schema.Types.ObjectId,
            required : true,
            unique : true,
        },
        status : {
            type : String ,
            required : true,
            enum : {
                values : ["accepted" , "rejected" , "ignored" , "interested"],
                message : '{VALUE} is incorrect status type '
            }
        }
    },
    {
        timestamps : true
    },
);

connectionRequestSchema.index({fromUserId : 1 , toUserId : 1})

connectionRequestSchema.pre("save" , function(next){
    const connectionRequest = this;
    if(connectionRequest.toUserId.equals(connectionRequest.fromUserId)){
        throw new Error("cannot sent connection request to yourself")
    }
    next();
})


const ConnectionRequest = new mongoose.model(
    "ConnectionRequest" , connectionRequestSchema);

module.exports = ConnectionRequest;