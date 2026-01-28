// const express = require("express");
// const router = express.Router();
// const authController = require("./controllers/auth.controller");

// router.post("/login/siswa", authController.loginSiswa);

// module.exports = router;

// import bcrypt from "bcrypt";
// import * as authService from "../services/auth.service.js";

// /* LOGIN */
// const loginAdmin = async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         if (!username || !password)
//             return res.status(400).json({ msg: "Username dan password wajib diisi" });

//         const admin = await authService.findAdminByUsername(username);

//         if (!admin)
//             return res.status(401).json({ msg: "User tidak ditemukan" });

//         const isMatch = await bcrypt.compare(password, admin.password);

//         if (!isMatch)
//             return res.status(401).json({ msg: "Password salah" });

//         res.status(200).json({
//             msg: "Login berhasil",
//             data: {
//                 id: admin.id,
//                 username: admin.username
//             }
//         });
//     } catch (error) {
//         res.status(500).json({ msg: "Error", error: error.message });
//     }
// };

// /* CREATE ADMIN (oleh admin) */
// const createAdmin = async (req, res) => {
//     try {
//         const { username, password } = req.body;

//         if (!username || !password)
//             return res.status(400).json({ msg: "Lengkapi data" });

//         const admin = await authService.createAdmin(username, password);

//         res.status(201).json({
//             msg: "Admin berhasil dibuat",
//             data: admin
//         });
//     } catch (error) {
//         res.status(500).json({ msg: "Error", error: error.message });
//     }
// };

// export { loginAdmin, createAdmin };

// import bcrypt from "bcrypt";
// import { findUser } from "../services/auth.service.js";

// const login = async (req, res) => {
//   const { username, password, role } = req.body;

//   if (!username || !password || !role) {
//     return res.status(400).json({ message: "Data tidak lengkap" });
//   }

//   const user = await findUser(username, role);

//   if (!user) {
//     return res.status(404).json({ message: "User tidak ditemukan" });
//   }

//   const isMatch = await bcrypt.compare(password, user.password);

//   if (!isMatch) {
//     return res.status(401).json({ message: "Password salah" });
//   }

//   res.json({
//     message: "Login berhasil",
//     role,
//     user: {
//       id: user.id,
//       username: user.username,
//     },
//   });
// };

// export { login };

// import bcrypt from "bcrypt";
// import jwt from "jsonwebtoken";
// import * as authService from "../services/auth.service.js";

// const JWT_SECRET = "ujikom_secret";

// export const login = async (req, res) => {
//   try {
//     const { username, password } = req.body;

//     if (!username || !password)
//       return res.status(400).json({ message: "Username & password wajib" });

//     const user = await authService.findUserByUsername(username);
//     if (!user)
//       return res.status(401).json({ message: "User tidak ditemukan" });

//     const isMatch = await bcrypt.compare(password, user.password);
//     if (!isMatch)
//       return res.status(401).json({ message: "Password salah" });

//     const token = jwt.sign(
//       { id: user.id, role: user.role },
//       JWT_SECRET,
//       { expiresIn: "2h" }
//     );

//     res.json({
//       message: "Login berhasil",
//       token,
//       role: user.role,
//     });
//   } catch (err) {
//     res.status(500).json({ message: err.message });
//   }
// };

import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import * as authService from "../services/auth.service.js";

const SECRET_KEY = "ini_rahasia";

export const login = async (req, res) => {
  const { username, password } = req.body;

  try {
    const user = await authService.findUserByUsername(username);
    if (!user) return res.status(401).json({ msg: "User not found" });

    const isMatch = await bcrypt.compare(password, user.password_hash);
    if (!isMatch) return res.status(401).json({ msg: "Password wrong" });

    const payload = { id: user.id, username: user.username, role: user.role };
    const token = jwt.sign(payload, SECRET_KEY, { expiresIn: "1h" });

    res.json({ username: user.username, role: user.role, token });
  } catch (err) {
    res.status(500).json({ msg: "Server error", data: err.message });
  }
};


