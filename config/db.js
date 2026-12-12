const {mongoose} = require('mongoose');

const connectDB = async () => {
  // Example using async/await
try {
  (await mongoose.connect(process.env.MONGO_URL),
  console.log("Database Connected Leonard Sucessfully")
 ); 
} catch (error) {
  console.error("Database connection failed", error.message || error);
  process.exit(1);
}

};
module.exports = connectDB;