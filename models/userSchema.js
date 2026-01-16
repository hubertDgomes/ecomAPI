const mongoose = require("mongoose")
const {Schema} = mongoose;

const userSchema = new Schema({
    name : {
        type : String,
        required : true
    },
    lastName : {
        type : String,
        required : true
    },
    email : {
        type : String,
        required : true
    },
    password : {
        type : String,
        required : true
    },
    otp : {
        type : String,
    },
    expOtp : {
        type : Date
    }
})

module.exports = mongoose.model("usersData" , userSchema)