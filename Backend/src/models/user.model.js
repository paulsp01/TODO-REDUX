import mongoose from "mongoose"
import jwt from "jsonwebtoken"

const userSchema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
    
    email:{
        type:String,
        unique:true,
        required:true
    },
    password:{
        type:String,
        required:true

    },
    role:{
        type:String,
        enum:["user","admin"],
        default:"user"
    },
    refreshToken:{
        type:String
    },
    
})

userSchema.methods.generateaccessToken = function () {
  return jwt.sign(
    {
      id: this._id,
      role: this.role,
    },
    process.env.accessToken,
    {
      expiresIn: process.env.accessToken_EXPIRE,
    }
  );
};

userSchema.methods.generaterefreshToken = function () {
  return jwt.sign(
    {
      id: this._id,
      role: this.role,
    },
    process.env.refreshToken,
    {
      expiresIn: process.env.refreshToken_EXPIRE,
    }
  );
};


const User=mongoose.model("users",userSchema)
export {User}