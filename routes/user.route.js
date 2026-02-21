const express = require("express");
const userControllers = require("../controllers/user.controller")
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const multer = require("multer");


const diskStorage = multer.diskStorage({
    destination:function(req,file,cb){
        cb(null,"uploads")
    },
    filename:function(req,file,cb){
        const ext = file.mimetype.split("/")[1];
        const filename = `${Date.now()}.${ext}`;
        cb(null,filename)
    }
})
const fileFilter = (req,file,cb)=>{
    const imageType = file.mimetype.split("/")[0];
    if(imageType === "image"){
       return cb(null,true)
    }else{
        return cb("file must be image",false)
    }
}
const upload = multer({storage:diskStorage,fileFilter});


router.route("/getUsers").get(verifyToken,userControllers.getAllUsers);
router.route("/:userId").get(userControllers.getSingleUser)
router.route("/register").post(upload.single("avatar"),userControllers.register)
router.route("/login").post(userControllers.login)


module.exports = router;
