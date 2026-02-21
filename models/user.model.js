const mongoose = require("mongoose");
const validate = require("validator")
const userSchema = new mongoose.Schema({
    username:{
        type:String,
        required:true,
    },
    email:{
        type:String,
        unique:true,
        validate:[validate.isEmail,"Must Be A Valid Email Adress"]
    },
    password:{
        type:String,
        required:true,
    },
    avatar:{
        type:String,
    },
    role:{
        type:String,
        enum:['USER','MODERATER',"ADMIN"],
        default:"USER"
    },
    token:{
        type:String,
    }
});
module.exports = mongoose.model("User",userSchema)