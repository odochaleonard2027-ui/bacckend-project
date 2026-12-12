const User = require("../model/userModel.js");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
// register new user
const registerUser = async (req, res) => {
    try {
        const { 
            username,
            name,
            email,
            password,
            phoneNumber,
            state, 
            country,
            profileImage,
            sex,
            dateOfBirth 
        }  = req.body;

        // check required fields
        if (
            !username ||
            !name ||
            !email || 
            !password ||
            !phoneNumber ||
            !state ||
            !country || 
            !sex ||
            !dateOfBirth
        ){
    return res.status(400).json({ message: "Please fill in all required fields" });
}
// check if user already exists
const existingUser = await User.findOne({ email });
if (existingUser) {
    return res.status(400).json({ message: "User already exists" });
}
const minlength = 6;
if (password.length < minlength) {
    return res.status(400).json({ message: "Password must be at least 6 characters long" });
}
// hash password
const salt = await bcrypt.genSalt(10);
const hashedPassword = await bcrypt.hash(password, salt);

// create new user
const newUser = new User({
    username,
    name,
    email,
    password: hashedPassword,
    phoneNumber,
    state,
    country,
    profileImage,
    sex,
    dateOfBirth,
});
await newUser.save();
res.status(201).json({ message: "User registered successfully.",
    user: {
        id: newUser._id,
        username: newUser.username,
        name: newUser.name,
        email: newUser.email,
      
       dateOfBirth: newUser.dateOfBirth,
      sex: newUser.sex,
      state: newUser.state,
      country: newUser.country,
      phoneNumber: newUser.phoneNumber,
      profileImage: newUser.profileImage,
    },
});
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
};
//login user
let loginUser = async (req, res) => {
    try{
     const{email, password} = req.body;
     //check required field
       if(!email) {
          return res 
          .status(400)
.json({message: "Please fill in the required space"});    
       }
      if(!password) {
       return res 
          .status(400)
.json({message: "Please fill in the required space"});          
        }
     //find user and include password hash
     const user = await User.findOne({email}).select("+password");
        if(!user) {
return res.status(400).json({message:"invalid email or password"});        
        }
     //compare password
     let isMatch = await
     bcrypt.compare(password, user.password);
     if(!isMatch) {
return res.status(400)
.json({ message: "invalid email or password"});        
     }
     //generate jwt token
    const token =
     jwt.sign({id: user. id},
      process.env.JWT_SECRET, {
      expiresIn:"14d"   
      });
     res.status(200).json({
          message: "User logged in sucessfully",
          token,
            user:{
              id: user._id,
              username: user.username,
              email: user.email,
              dateOfBirth: user.dateOfBirth,
              sex: user.sex,
              state: user.state,
              country: user.country,
              phoneNumber: user.phoneNumber,
              profileImage: user.profileImage,
              name: user.name
           }
         });
    } catch (error) {
        console.error(error);
res.status(500).json({ message: "Server error"})        
   }   
};
   
   
   // Get All Users 
const getAllUsers = async (req, res) => {
    try {
       const users = await User.find().select("-password");
       res.status(200).json(users);
    } catch (error) {
         console.error(error);
       res.status(500).json({ message: "Server error"});
    }
};

//Get user by id
const getUserById = async (req, res) => {
    try{
        const user = await
        User.findById(req.params.id).select("-password")
        if (!user) {
            return res.status(404).json({
                message: "User not found"
            });
        }
        res.status(200).json(user);
    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};


// UPDATE USER
const updateUser = async (req, res) => {
  try {
    const {
      username,
      email,
      phoneNumber,
      address,
      state,
      country,
      sex,
      dob,
    } = req.body;

    const user = await User.findByIdAndUpdate(
      req.params.id,
      {
        username,
        email,
        phoneNumber,
        address,
        state,
        country,
        sex,
        dob,
      },
      {
        new: true,
        runValidators: true,
      }
    );

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User updated successfully",
      user,
    });
  } catch (error) {
    res.status(400).json({
      message: error.message,
    });
  }
};

// DELETE USER
const deleteUser = async (req, res) => {
  try {
    const user = await User.findByIdAndDelete(req.params.id);

    if (!user) {
      return res.status(404).json({
        message: "User not found",
      });
    }

    res.status(200).json({
      message: "User deleted successfully",
    });
  } catch (error) {
    res.status(400).json({
      message: "Invalid user ID",
    });
}
};
module.exports = {
  registerUser,
  loginUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,

};