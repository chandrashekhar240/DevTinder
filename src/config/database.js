const mongoose = require("mongoose");

const connectDB = async() => {
    await mongoose.connect("mongodb+srv://charujoshi240_db_user:61qMxMfMaNsOLwWq@namastenode.p8griwq.mongodb.net/DevTinder");
}

module.exports = connectDB;