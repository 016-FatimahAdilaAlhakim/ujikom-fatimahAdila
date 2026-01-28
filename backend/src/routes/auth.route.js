// // const loginSiswa = (req, res) => {
// //   const { username, password } = req.body;

// //   // sementara belum pakai database
// //   if (username === "siswa01" && password === "12345") {
// //     return res.json({
// //       message: "Login siswa berhasil",
// //       token: "dummy-token-siswa"
// //     });
// //   }

// //   res.status(401).json({ message: "Username atau password salah" });
// // };

// // module.exports = {
// //   loginSiswa
// // };

// // import express from "express";
// // import db from "../db.js";
// // import bcrypt from "bcrypt";

// // const router = express.Router();

// // // LOGIN ADMIN / SISWA
// // router.post("/login", async (req, res) => {
// //     const { username, password, role } = req.body; // role: 'admin' atau 'siswa'
// //     if (!username || !password || !role) return res.status(400).json({ error: "Lengkapi semua field" });

// //     try {
// //         const table = role === "admin" ? "admin" : "siswa";
// //         const [rows] = await db.execute(`SELECT * FROM ${table} WHERE username = ?`, [username]);
// //         if (rows.length === 0) return res.status(401).json({ error: "User tidak ditemukan" });

// //         const user = rows[0];
// //         const match = await bcrypt.compare(password, user.password);
// //         if (!match) return res.status(401).json({ error: "Password salah" });

// //         res.json({ message: "Login berhasil", user: { id: user.id, username: user.username, role } });
// //     } catch (err) {
// //         res.status(500).json({ error: err.message });
// //     }
// // });

// // export default router;

// import express from "express";
// import db from "../config/db.js";

// const router = express.Router();

// /* ----------------- GET semua user ----------------- */
// router.get("/", async (req, res) => {
//     try {
//         const [rows] = await db.execute("SELECT id, username FROM siswa"); // Hanya username & id ditampilkan
//         res.json(rows);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Tambah user (Siswa/Admin) ----------------- */
// router.post("/", async (req, res) => {
//     const { username, password, role } = req.body; // role: 'siswa' atau 'admin'
//     if (!username || !password || !role) return res.status(400).json({ error: "Lengkapi semua field" });

//     try {
//         const hashedPassword = await bcrypt.hash(password, 10);
//         let table = role === "admin" ? "admin" : "siswa";

//         const [result] = await db.execute(
//             `INSERT INTO ${table} (username, password) VALUES (?, ?)`,
//             [username, hashedPassword]
//         );

//         res.json({ message: `${role} berhasil ditambahkan`, id: result.insertId });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Update user ----------------- */
// router.put("/:id", async (req, res) => {
//     const { id } = req.params;
//     const { username, password, role } = req.body; 
//     if (!role) return res.status(400).json({ error: "Role harus ditentukan" });

//     try {
//         let table = role === "admin" ? "admin" : "siswa";
//         let hashedPassword = password ? await bcrypt.hash(password, 10) : null;

//         let query = "UPDATE " + table + " SET username=? " + (hashedPassword ? ", password=?" : "") + " WHERE id=?";
//         let params = hashedPassword ? [username, hashedPassword, id] : [username, id];

//         await db.execute(query, params);
//         res.json({ message: `${role} berhasil diperbarui` });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Hapus user ----------------- */
// router.delete("/:id/:role", async (req, res) => {
//     const { id, role } = req.params;
//     if (!role) return res.status(400).json({ error: "Role harus ditentukan" });

//     try {
//         let table = role === "admin" ? "admin" : "siswa";
//         await db.execute(`DELETE FROM ${table} WHERE id=?`, [id]);
//         res.json({ message: `${role} berhasil dihapus` });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// export default router;

// import express from "express";
// import db from "../config/db.js";
// import jwt from "jsonwebtoken";

// const router = express.Router();
// const JWT_SECRET = "secret_ujikom123"; // rahasiakan

// /* ----------------- LOGIN ADMIN / SISWA ----------------- */
// router.post("/login", async (req, res) => {
//     const { username, password, role } = req.body;
//     if (!username || !password || !role) return res.status(400).json({ error: "Lengkapi semua field" });

//     try {
//         const table = role === "admin" ? "admin" : "siswa";
//         const [rows] = await db.execute(`SELECT * FROM ${table} WHERE username = ?`, [username]);

//         if (rows.length === 0) return res.status(401).json({ error: "User tidak ditemukan" });

//         const user = rows[0];
//         // Tanpa bcrypt: langsung cek plain password
//         if (password !== user.password) return res.status(401).json({ error: "Password salah" });

//         // Buat JWT
//         const token = jwt.sign(
//             { id: user.id, username: user.username, role },
//             JWT_SECRET,
//             { expiresIn: "2h" }
//         );

//         res.json({
//             message: "Login berhasil",
//             token,
//             user: { id: user.id, username: user.username, role }
//         });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- GET semua user ----------------- */
// router.get("/", async (req, res) => {
//     try {
//         const [rows] = await db.execute("SELECT id, username FROM siswa");
//         res.json(rows);
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Tambah user ----------------- */
// router.post("/", async (req, res) => {
//     const { username, password, role } = req.body;
//     if (!username || !password || !role) return res.status(400).json({ error: "Lengkapi semua field" });

//     try {
//         const table = role === "admin" ? "admin" : "siswa";
//         const [result] = await db.execute(
//             `INSERT INTO ${table} (username, password) VALUES (?, ?)`,
//             [username, password] // plain text
//         );

//         res.json({ message: `${role} berhasil ditambahkan`, id: result.insertId });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Update user ----------------- */
// router.put("/:id", async (req, res) => {
//     const { id } = req.params;
//     const { username, password, role } = req.body;
//     if (!role) return res.status(400).json({ error: "Role harus ditentukan" });

//     try {
//         const table = role === "admin" ? "admin" : "siswa";
//         let query = "UPDATE " + table + " SET username=? " + (password ? ", password=?" : "") + " WHERE id=?";
//         let params = password ? [username, password, id] : [username, id];

//         await db.execute(query, params);
//         res.json({ message: `${role} berhasil diperbarui` });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// /* ----------------- Hapus user ----------------- */
// router.delete("/:id/:role", async (req, res) => {
//     const { id, role } = req.params;
//     if (!role) return res.status(400).json({ error: "Role harus ditentukan" });

//     try {
//         const table = role === "admin" ? "admin" : "siswa";
//         await db.execute(`DELETE FROM ${table} WHERE id=?`, [id]);
//         res.json({ message: `${role} berhasil dihapus` });
//     } catch (err) {
//         res.status(500).json({ error: err.message });
//     }
// });

// export default router;

// import express from "express";
// import { login } from "../controllers/auth.controller.js";

// const router = express.Router();

// router.post("/auth/login", login);

// export default router;

import express from "express";
import { login } from "../controllers/auth.controller.js";

const router = express.Router();
router.post("/login", login);

export default router;
