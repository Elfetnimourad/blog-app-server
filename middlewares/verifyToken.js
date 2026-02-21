const User = require("../models/user.model");
const jwt = require("jsonwebtoken")

const verifyToken = async(req,res,next)=>{

    const authHeaders = req.headers["authorization"] || req.headers["Authorization"]

if(!authHeaders){
    console.log(authHeaders)
    return res.status(401).json("Is Not Authorized")
}

    const token = authHeaders.split(" ")[1]

    try{
const currentUser = await jwt.verify(token,process.env.JWT_SECRET_KEY);
req.currentUser = currentUser;
console.log(currentUser)
next()
    }catch{
res.status(401).json("Token is Invalid")
    }
}
module.exports = verifyToken;