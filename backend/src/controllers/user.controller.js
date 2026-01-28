import * as userService from "../services/user.service.js";
import bcrypt from "bcryptjs";

export const getAllUsers = async (req, res) => {
  try {
    const users = await userService.getAllUsers();
    res.json({ msg: "Success", data: users });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const createUser = async (req, res) => {
  try {
    const { username, nama_lengkap, role, password } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const user = await userService.createUser(username, nama_lengkap, role, password_hash);
    res.status(201).json({ msg: "User created", data: user });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const updateUser = async (req, res) => {
  try {
    const { id } = req.params;
    const { username, nama_lengkap, role, password } = req.body;
    const password_hash = await bcrypt.hash(password, 10);
    const affectedRows = await userService.updateUser(id, username, nama_lengkap, role, password_hash);
    if (!affectedRows) return res.status(404).json({ msg: "User not found" });
    res.json({ msg: "User updated", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};

export const deleteUser = async (req, res) => {
  try {
    const { id } = req.params;
    const affectedRows = await userService.deleteUser(id);
    if (!affectedRows) return res.status(404).json({ msg: "User not found" });
    res.json({ msg: "User deleted", data: affectedRows });
  } catch (err) {
    res.status(500).json({ msg: "Error", data: err.message });
  }
};
