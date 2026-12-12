const express = require("express");
const router = express.Router();
const {createProduct} = require("../controller/productController");
const {protect} = require("../middleware/authmiddleware")
const {getAllProduct} = require("../controller/productController")
const {getProductById} = require("../controller/productController")
const {deleteProduct} = require("../controller/productController")
const {updateProduct} = require("../controller/productController")
// register a new route
router.post("/create", protect, createProduct);
router.get("/", getAllProduct);
router.get("/products/:id", getProductById);
router.delete("/products/:id", protect, deleteProduct);
router.put("/products/:id", protect, updateProduct);


module.exports = router;