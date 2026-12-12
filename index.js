require('dotenv').config();

const express = require('express');
const cors = require('cors');
const dns = require('dns');
dns.setServers(['8.8.8.8', '1.1.1.1']);
const connectDB = require('./config/db');
const userRoutes = require('./route/userRoute');
const blogRoutes = require('./route/blogRoute');
const productRoutes = require('./route/productRoute');
const app = express();
// MIDDLEWARES
app.use(express.json());
app.use(cors());

const PORT = process.env.PORT || 3000;
// HOME ROUTE
app.get('/', (req, res) => {
  res.send('Welcome to the Student Lodge and Accomadation Finder (SLAF)');
});
// USER ROUTES
app.use("/api/users", userRoutes);
app.use("/api/blogs", blogRoutes);
app.use("/api/products", productRoutes);
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


// connect to the database
connectDB();