const productModel = require("../model/productModel");

// create a new product
const createProduct = async (req, res ) => {
    try{
        const { title, description, catergories, prices, image, author } = req.body;

        //Check required fields
        if (!title || !description || !catergories || !prices || !image || !author) {
            return res.status(400).json({
                mesage: "Please fill all fields"
            });
        }
        const product = await productModel.create({
            title,
            description,
            catergories,
            prices,
            image,
            author: req.user.id,
        });
        const populatedProduct = await product.populate(
         "author", 
         "-password",
         "-phonenumber",
       );
        res
          .status(201)
          .json({ 
             message: "Product created successfully", 
             product: populatedProduct,
          });
        } catch (error) {
          res.status(500).json({
            message: error.message,
          });  
    }
};

// get all blog
const getAllProduct = async (req, res) => {
    try{
        const product = await productModel.find().populate("author", "-password");
        res.status(200).json({product});
    } catch (error) {
        res.status(500).json({
            message:error.message,
        });
    }
};

// get all user by id
const getProductById = async (req, res) => {
    try{
        const product = await productModel
        .findById(req.params.id)
        .populate("author","-password");
    if (!product) {
        return res.status(404).json({
            message: "Product not found"
        });
    }    
     res.status(200).json({
        message: "Product not found",
     });   
    } catch (error){
        res.status(500).json({
            message: error.message,
        });
    }
};

// delete a Product
const deleteProduct = async (req, res) => {
    try{
      const product = await productModel.findByIdAndDelete(req.params.id);
      if (!product) {
        return res.status(404).json({
            message: "Product not found",
        });
      } 
      res.status(200).json({
        message: "Product deleted sucessfully"
      });
    } catch (error){
        res.status(200).json({
            message: message.error
        });
    }
};

// update a product
const updateProduct = async (req, res) => {
  try {
    const product = await productModel.findById(req.params.id);
    if (!product) {
      return res.status(404).json({
        message: "Product not found",
      });
    }
    const { title, description, catergories, prices, image } = req.body;
    if (title) product.title = title;
    if (description) product.description = description;
    if (catergories) product.catergories = catergories;
    if (prices) product.prices = prices;
    if (image) product.image = image;
    await product.save();
    res.status(200).json({ message: "Product updated successfully", blog });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};
module.exports = {createProduct, getAllProduct, getProductById, deleteProduct, updateProduct};