
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
const User = require("../models/user.model");

//getAllUsers
const getAllUsers = async(req,res)=>{

    const users = await User.find();
    res.status(200).json(users)
}
//get single user
const getSingleUser = async(req,res)=>{
const userId = req.params.userId;
console.log("userId",userId)
try{
    const user = await User.findById({_id:userId});
if(!user){
    return res.status(404).json("User Not Found")
}

    res.status(200).json(user)
}catch(err){
  console.log(err)
}

}
//register
const register = async(req,res)=>{
console.log(req.body)

    let {username,email,password,role} = req.body;

    const oldUser = await User.find({email});
    console.log("oldUser",oldUser)
    if(!oldUser){
       return res.status(404).json("You are already signed")
    }
const hashedPassword = await bcrypt.hash(password,10);
    if(email === "moradtao2000@gmail.com"){
    role = "ADMIN";
}
    const newUser = new User({
        username,
        email,
        password:hashedPassword,
        avatar: `http://localhost:9000/uploads/${req.file.filename}`,
        role
    });
const token = jwt.sign({email:newUser.email,password:newUser.password,role:newUser.role},process.env.JWT_SECRET_KEY)

    newUser.token = token;
    await newUser.save();
    res.status(201).json(newUser)
}

//login
const login = async(req,res)=>{
const {password,email} = req.body;

const user = await User.findOne({email})
if(!user){
    return res.status(404).json("You Have To Signed")
}

if(!password && !email){
    return res.status(400).json("email and password must be valid")
}
const comparedPassword = bcrypt.compare(password,user.password);
if(comparedPassword && user){
const token = await jwt.sign({email:user.email,password:user.password,role:user.role},process.env.JWT_SECRET_KEY)
    user.token = token;
    return res.status(201).json({user})
}else{
        return res.status(404).json("Not Found")

}

}
//login

module.exports = {
    getAllUsers,
    register,
    login,
    getSingleUser
}