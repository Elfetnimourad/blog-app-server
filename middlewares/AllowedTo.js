

    module.exports =(...roles)=>{
            console.log("roles",roles)

        return (req,res,next)=>{
            if(!roles.includes(req.currentUser.role)){
                 
               return  next(res.status(404).json("There Is No Role"))
            }
            next()
        }
     }