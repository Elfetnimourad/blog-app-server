const express = require("express")
const User = require("../models/user.model");


const Blog = require("../models/blogs.model")


//Get Blogs
const getBlogs = async(req,res)=>{
const blogs = await Blog.find();
res.status(200).json(blogs)
}
//Get Single Blog
const getSingleBlog = async(req,res)=>{
    const blogId = req.params.blogID;
    console.log(blogId)
    try{
const blog = await Blog.findById({_id:blogId});
      if(!blog){
        return res.status(404).json("This is Blog Not Found")
      }
    res.status(200).json(blog)
    }catch{
res.status(400).json("Bad Request");
    }
    
}
//Post Blogs 

const postBlogs = async(req,res)=>{
const {title,content,timestamp,timeLine,username} = req.body;
const newBlog = new Blog({
    title,
    content,
    timestamp,
    timeLine,
    username
});
await newBlog.save()
res.status(201).json(newBlog);

};

//Delete Blogs
const deleteBlogs =async(req,res)=>{
const blogID = req.params.blogID;
    const deletedBlog = await Blog.deleteOne({_id:blogID});
    res.status(200).json(deletedBlog);
}

module.exports = {
    getBlogs,
    getSingleBlog,
    postBlogs,
    deleteBlogs
}