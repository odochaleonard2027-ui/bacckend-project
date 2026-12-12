const blogModel = require("../model/blogModel");

// create a new blog
const createBlog = async (req, res ) => {
    try{
        const { title, content, image, author } = req.body;

        //Check required fields
        if (!title || !content || !author) {
            return res.status(400).json({
                mesage: "Please fill all fields"
            });
        }
        const blog = await blogModel.create({
            title,
            content,
            image,
            author: req.user.id,
        });
        const populatedBLog = await blog.populate(
         "author", 
         "-password",
         "-phonenumber",
       );
        res
          .status(201)
          .json({ 
             message: "Blog created successfully", 
             blog: populatedBlog,
          });
        } catch (error) {
          res.status(500).json({
            message: error.message,
          });  
    }
};

// get all blog
const getAllBlogs = async (req, res) => {
    try{
        const blogs = await blogModel.find().populate("author", "-password");
        res.status(200).json({blogs});
    } catch (error) {
        res.status(500).json({
            message:error.message,
        });
    }
};

// get all user by id
const getBlogById = async (req, res) => {
    try{
        const blog = await blogModel
        .findById(req.params.id)
        .populate("author","-password");
    if (!blog) {
        return res.status(404).json({
            message: "Blog not found"
        });
    }    
     res.status(200).json({
        message: "Blog not found",
     });   
    } catch (error){
        res.status(500).json({
            message: error.message,
        });
    }
};

// delete a Blog
const deleteBlog = async (req, res) => {
    try{
      const blog = await blogMode.findByIdAndDelete(req.params.id);
      if (!blog) {
        return res.status(404).json({
            message: "Blog not found",
        });
      } 
      res.status(200).json({
        message: "Blog deleted sucessfully"
      });
    } catch (error){
        res.status(200).json({
            message: message.error
        });
    }
};

// update a blog
//update a blog
const updateBlog = async (req, res) => {
  try {
    const blog = await blogModel.findById(req.params.id);
    if (!blog) {
      return res.status(404).json({
        message: "Blog not found",
      });
    }
    const { title, content, image } = req.body;
    if (title) blog.title = title;
    if (content) blog.content = content;
    if (image) blog.image = image;
    await blog.save();
    res.status(200).json({ message: "Blog updated successfully", blog });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {createBlog, getAllBlogs, getBlogById,deleteBlog, updateBlog};