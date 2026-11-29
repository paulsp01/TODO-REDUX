
import bcrypt from "bcryptjs";
import {User} from "../models/user.model.js";
import { asyncHandler } from "../utils/asyncHandler.js";
import bcrtpt from "bcryptjs"
import { Todo } from "../models/todo.model.js";

async function generateToken(userId){
   try {
    const user = await User.findById(userId);

   
    const refreshToken = await user.generaterefreshToken();
   
    user.refreshToken = refreshToken;
    await user.save({ validateBeforeSave: false });
    return  refreshToken ;
  } catch (error) {
    throw new Error(
      "Something went wrong while generating accessToken and refreshToken",
      error,
    );
  }
}

export const registerUser = asyncHandler(async (req, res) => {
  try {
    const {name, username, email, password} = req.body;
    if (!name || !email || !password) {
      return res.status(400).json({message: "All field required"});
    }
   

    const existingUser = await User.findOne({email});
    if (existingUser) {
      return res.status(400).json({message: "User already exist"});
    }
    const hashedPassword = await bcrtpt.hash(password, 10);
    const newUser = await User.create({
      name,
     
      email,
      password: hashedPassword,
      role: "user",
    });
    
    return res.status(201).json({message: "user created successfully", user: newUser});
  } catch (error) {
    return res.status(500).json({message: "Internal server error", error:error.message});
  }
});

export const loginUser = asyncHandler(async (req, res) => {
  try {
    const {email, password} = req.body;
   
    if (!email || !password) {
      return res.status(400).json({message: "All field required"});
    }

    const user = await User.findOne({email});
    
 
    if (!user) {
      return res.status(400).json({message: "You are not authorized"});
    }

    const isPasswordCorrect = await bcrypt.compare(password,user.password);

   
    if (!isPasswordCorrect) {
      return res.status(400).json({message: "email or password are invalid"});
    }

    const refreshToken = await generateToken(user._id);
    
    const options = {httpOnly: true, secure: true,sameSite:"none"};

    return res
      .status(201)
      .cookie("refreshToken", refreshToken, options)
      .json({message: "you are logged in", user});
  } catch (error) {
    return res.status(500).json({message: "Internal server error", error:error.message});
  }
});

export const logoutUser = asyncHandler(async (req, res) => {
  try {
    await User.findByIdAndUpdate(
      req.user._id,
      {$set: {refreshToken: undefined}},
      {returnDocument: 'after'},
    );

    const options = {httpOnly: true, secure: true,sameSite:"none"};
    return res
      .status(200)
      .clearCookie("refreshToken", options)
      .json({message: "User Logged Out Successfully"});
  } catch (error) {
    return res.status(500).json({message: "Internal server error", error});
  }
});

export const getAllUser = asyncHandler(async (req, res) => {
  try {
    const users = await User.find()
        .select("-password -refreshToken")
        .lean();

    const todos = await Todo.find()
        .select("title description completed user")
        .lean();

    const allUser = users.map((user) => ({
        ...user,
        todos: todos.filter(
            (todo) => todo.user.toString() === user._id.toString()
        )
    }));

    return res.status(200).json({
      message: "All users fetched successfully",
      users: allUser
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
});

export const getCurrentUser = asyncHandler(async (req, res) => {
  try {
    const userId = req.user._id;
    if (!userId) {
      return res.status(400).json({message: "invalid userid"});
    }

    const user = await User.findById(userId);
    if (!user) {
      return res.status(400).json({message: "user not found"});
    }

    return res.status(200).json({message: "user fetched successfully", user});
  } catch (error) {
    return res.status(500).json({message: "Internal server error", error});
  }
});


export const deleteUser = asyncHandler(async (req, res) => {
  try {
  const userId = req.params.userId;

    if (!userId) {
      return res.status(400).json({
        message: "User ID is required"
      });
    }

    const user = await User.findById(userId);

    if (!user) {
      return res.status(404).json({
        message: "User not found"
      });
    }

    await User.findByIdAndDelete(userId);

    return res.status(200).json({
      message: "User deleted successfully"
    });

  } catch (error) {
    return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
  }
});


export const updateRoleController=asyncHandler(async (req,res)=>{
 try {
     const { userId } = req.params;
  const { role } = req.body;

    if (role !== "user" && role !== "admin") {
    return res.status(400).json({
      message: "Invalid role"
    });
  }
   const user = await User.findById(userId) .select("-password -refreshToken");;

  if (!user) {
    return res.status(404).json({
      message: "User not found"
    });
  }

   if (user._id.toString() === req.user._id.toString() && role === "user") {
    return res.status(400).json({
      message: "You cannot remove your own admin role"
    });
  }
  user.role = role;

  await user.save();

    return res.status(200).json({
    message: "User role updated successfully",
    user
  });

 } catch (error) {
   return res.status(500).json({
      message: "Internal server error",
      error: error.message
    });
 }

})