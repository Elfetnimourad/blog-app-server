const mongoose = require("mongoose");

const blogSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true,
    },
    content:{
        type:String,
        required:true,
    },
     timestamp:{
       type:String
    },
    username:{
      type:String,
    },
    timeLine:{
      type:Number
    }
})
module.exports = mongoose.model("Blog",blogSchema)