const express = require("express");
const {userAuth} = require("../middlewares/auth");
const ConnectionRequest = require("../models/connectionRequest");
const User = require("../models/user");

const requestRouter = express.Router();

requestRouter.post("/request/:status/:toUserId" , userAuth , async(req , res) => {
    try{
        const fromUserId = req.user._id;
        const toUserId = req.params.toUserId;
        const status = req.params.status;

        const allowedStaataus = ["ignored" , "interested"];
        if(!allowedStaataus.includes(status)){
            return res.status(400).send("Error : Invalid status type " + status);
        }

        // if(fromUserId.toString() === toUserId.toString()){
        //     return res.status(400).send("Error : You cannot send request to yourself");
        // }

        const toUser = await User.findById(toUserId);
        if(!toUser){
            return res.status(400).send("Error : User not found");
        }

        const existingConnectionRequest = await ConnectionRequest.findOne({
            $or : [
                {fromUserId , toUserId},
                {fromUserId : toUserId , toUserId : fromUserId}
            ]
        })

        if(existingConnectionRequest){
            return res.status(400).send("Error : Connection request already exists");
        }
        const connectionRequest = new ConnectionRequest({
            fromUserId,
            toUserId,
            status
        })

        const data = await connectionRequest.save();
        res.json({
            message : "Connection request sent succesfully",
            data,
        })

    }
    catch(err){
        res.status(400).send("ERROR : " + err.message);
    }
})

module.exports = requestRouter;