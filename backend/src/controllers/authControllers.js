import jwt from "jsonwebtoken";
import User from "../models/User.js"

// helper function
const findUserByEmail = async (email) => {
  return await User.findOne({ email });
};

// controller function
export const register = async (req, res) => {
  try {  
    
    const { username, email, password } = req.body;

    if (!username || !email || !password) {
      return res.status(400).json({ message: "Please add all values in the request body" });
    }

    const existingUser = await findUserByEmail(email);
    if (existingUser) {
      return res.status(400).json({ message: "Email already in use" });
    }

    const person = new User({ name: username, email, password });
    await person.save();
    return res.status(201).json({ person });

  } catch (error) {
    console.error("Error in register controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const login = async (req, res) => {
  try {  
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: "Please add email and password" });
    }

    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(400).json({ message: "User not found" });
    }
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(400).json({ message: "User not found" });
    }

    const token = jwt.sign(
      { id: user._id, name: user.name },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );

    return res.status(200).json({ message: "User logged in", token });
  } catch (error) {
    console.error("Error in login controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const getAllUsers = async (req, res) => {
  try {  
    let users = await User.find({});
    return res.status(200).json({ users });
  } catch (error) {
    console.error("Error in getAllUsers controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error in getUser controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};


