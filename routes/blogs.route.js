const express = require("express");
const blogsControllers = require("../controllers/blog.contollers")
const router = express.Router();
const verifyToken = require("../middlewares/verifyToken");
const AllowedTo = require("../middlewares/AllowedTo");


router.route("/")
.get(blogsControllers.getBlogs)
.post(blogsControllers.postBlogs)

router.route("/:blogID")
.get(blogsControllers.getSingleBlog)
.delete(verifyToken,AllowedTo("ADMIN"),blogsControllers.deleteBlogs)



module.exports = router;
