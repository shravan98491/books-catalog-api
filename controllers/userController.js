import User from "../models/userModel.js";

// @desc Get all users (admin)
export const getUsers = async (req, res) => {
  const users = await User.find().select("-password");
  res.json(users);
};

// @desc Get logged-in user profile
export const getProfile = async (req, res) => {
  res.json(req.user);
};
