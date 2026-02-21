require("dotenv").config()
const express = require("express");
const mongoose = require("mongoose");
const path = require("node:path");
const http = require("node:http");
const {Server} = require("socket.io");
const cors = require("cors");
const app = express();
const blogRoute = require("./routes/blogs.route");
const userRoute = require("./routes/user.route");

const server = http.createServer(app);
const io = new Server(server,{
    cors:{
       origin:"http://localhost:3000",
       methods:["GET","POST","DELETE"]
    }
})
app.use(cors())
app.use(express.json())
app.use("/blogs",blogRoute)
app.use("/users",userRoute)
app.use("/uploads",express.static(path.join(__dirname,"uploads")))


mongoose.connect(process.env.MONGO_URL).then(()=>{
    console.log("Your DB is Connected With The Server")
})
io.on("connection",(socket)=>{
    socket.on("add_blog",(data)=>{
        io.emit("show_data",data)
    });
    socket.on("delete_blog",(data)=>{
        console.log("delesssted blog",data)
        io.emit("clear_data",data)
    })
})


server.listen(process.env.PORT,()=>{
    console.log("listen on port 9000")
})