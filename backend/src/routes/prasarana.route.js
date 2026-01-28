// import express from "express";
// import db from "../config/db.js";

// const router = express.Router();

// // GET semua prasarana
// router.get("/", async (req, res) => {
//     const [rows] = await db.execute("SELECT * FROM prasarana");
//     res.json(rows);
// });

// // POST tambah prasarana
// router.post("/", async (req, res) => {
//     const { nama_barang, status, jumlah_total, jumlah_tersedia } = req.body;
//     const [result] = await db.execute(
//         "INSERT INTO prasarana (nama_barang, status, jumlah_total, jumlah_tersedia) VALUES (?, ?, ?, ?)",
//         [nama_barang, status, jumlah_total, jumlah_tersedia]
//     );
//     res.json({ message: "Prasarana ditambahkan", id: result.insertId });
// });

// // PUT update prasarana
// router.put("/:id", async (req, res) => {
//     const { id } = req.params;
//     const { nama_barang, status, jumlah_total, jumlah_tersedia } = req.body;
//     await db.execute(
//         "UPDATE prasarana SET nama_barang=?, status=?, jumlah_total=?, jumlah_tersedia=? WHERE id=?",
//         [nama_barang, status, jumlah_total, jumlah_tersedia, id]
//     );
//     res.json({ message: "Prasarana diperbarui" });
// });

// // DELETE prasarana
// router.delete("/:id", async (req, res) => {
//     const { id } = req.params;
//     await db.execute("DELETE FROM prasarana WHERE id=?", [id]);
//     res.json({ message: "Prasarana dihapus" });
// });

// // **PENTING: harus export default router**
// export default router;

// import express from "express";
// import db from "../config/db.js";
// import { verifyToken } from "../middlewares/auth.middleware.js";

// const router = express.Router();

// // Semua route di bawah harus login dulu
// router.use(verifyToken);

// // GET semua prasarana
// router.get("/", async (req, res) => {
//     const [rows] = await db.execute("SELECT * FROM prasarana");
//     res.json(rows);
// });

// // POST tambah prasarana
// router.post("/", async (req, res) => {
//     const { nama_barang, status, jumlah_total, jumlah_tersedia } = req.body;
//     const [result] = await db.execute(
//         "INSERT INTO prasarana (nama_barang, status, jumlah_total, jumlah_tersedia) VALUES (?, ?, ?, ?)",
//         [nama_barang, status, jumlah_total, jumlah_tersedia]
//     );
//     res.json({ message: "Prasarana ditambahkan", id: result.insertId });
// });

// export default router;

import express from "express";
import { getAllPrasarana, createPrasarana, updatePrasarana, deletePrasarana } from "../controllers/prasarana.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Semua user bisa lihat daftar prasarana
router.get("/", verifyToken(["admin","siswa"]), getAllPrasarana);

// Admin only
router.post("/", verifyToken(["admin"]), createPrasarana);
router.put("/:id", verifyToken(["admin"]), updatePrasarana);
router.delete("/:id", verifyToken(["admin"]), deletePrasarana);

export default router;
