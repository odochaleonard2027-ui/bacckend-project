const express = require("express");
const router = express.Router();
const {createBlog} = require("../controller/blogController");
const {protect} = require("../middleware/authmiddleware")
const {getAllBlogs} = require("../controller/blogController")
const {getBlogById} = require("../controller/blogController")
const {deleteBlog} = require("../controller/blogController")
const {updateBlog} = require("../controller/blogController")
// register a new route
router.post("/create", protect, createBlog);
router.get("/", getAllBlogs);
router.get("/blogs/:id", getBlogById);
router.delete("/blogs/:id",protect, deleteBlog);
router.put("/blogs/:id",protect, updateBlog);


module.exports = router;