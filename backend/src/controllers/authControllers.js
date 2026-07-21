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
    return res.status(201).json({ person: { _id: person._id, name: person.name, email: person.email } });

  } catch (error) {
    if (error.name === "ValidationError") {
      const firstError = Object.values(error.errors)[0];
      return res.status(400).json({ message: firstError?.message || "Invalid signup data" });
    }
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
    let users = await User.find({}).select("name email");
    return res.status(200).json({ users });
  } catch (error) {
    console.error("Error in getAllUsers controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const getUser = async (req, res) => {
  try {
    const user = await User.findById(req.params.id).select("name");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error in getUser controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

export const getMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id).select("name email gridStartHour gridEndHour");
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }
    return res.status(200).json({ user });
  } catch (error) {
    console.error("Error in getMe controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};

export const updateMe = async (req, res) => {
  try {
    const user = await User.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    const { name, gridStartHour, gridEndHour } = req.body;

    if (name !== undefined) user.name = name;
    if (gridStartHour !== undefined) user.gridStartHour = gridStartHour;
    if (gridEndHour !== undefined) user.gridEndHour = gridEndHour;

    if (
      !(Number.isInteger(user.gridStartHour) && Number.isInteger(user.gridEndHour)) ||
      user.gridStartHour < 0 || user.gridEndHour > 24 ||
      user.gridStartHour >= user.gridEndHour
    ) {
      return res.status(400).json({ message: "Invalid timetable hour range" });
    }

    await user.save(); // .save() so name length validators run

    return res.status(200).json({
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        gridStartHour: user.gridStartHour,
        gridEndHour: user.gridEndHour,
      },
    });
  } catch (error) {
    if (error.name === "ValidationError") {
      return res.status(400).json({ message: "Name must be 3-50 characters" });
    }
    console.error("Error in updateMe controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
};


