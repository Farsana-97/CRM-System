import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import userModel from "../models/userModel.js";


// register

export const registerUser = async (req, res) => {
  const { username, password, role } = req.body;

  try {
    if (!username || !password || !role) {
      return res.json({ message: "Some fields are empty" });
    }

    const userwithusername = await userModel.findOne({ username });
    if (userwithusername) {
      return res.json({ message: "User already existed" });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await userModel.create({
      username,
      password_hash: hashedPassword,
      role,
    });

    res.json({
      message: "User Registered Succssfully ",
      id:newUser._id,
      username:newUser.username,
      role:newUser.role,
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// login a token creation

export const loginUser = async (req, res) => {
  const { username, password } = req.body;
  try{

  const user = await userModel.findOne({ username });
  if (!user) {
    return res.status(400).json({ message: "Invalid credentials" });
  }

  const verified = await bcrypt.compare(password, user.password_hash);
  if (!verified) {
    return res.status(400).json({ message: "Incorrect Password" });
  }

  const token = jwt.sign({ userId: user._id, role: user.role }, process.env.JWT_SECRET);

  res.json({ message: "Logged in successfully", token });
  }catch (err) {
    res.status(500).json({ error: err.message });
  }
};
