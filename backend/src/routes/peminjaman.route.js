import express from "express";
import {
  createPeminjaman,
  cancelPeminjaman,
  approvePeminjaman,
  returnPeminjaman,
  getHistoryUser,
  getAllHistory,
} from "../controllers/peminjaman.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// User
router.post("/", verifyToken(["siswa"]), createPeminjaman);
router.delete("/:id", verifyToken(["siswa"]), cancelPeminjaman);
router.get("/history", verifyToken(["siswa"]), getHistoryUser);
router.put("/return/:id", verifyToken(["siswa"]), returnPeminjaman);


// Admin
router.put("/approve/:id", verifyToken(["admin"]), approvePeminjaman);
router.get("/history/all", verifyToken(["admin"]), getAllHistory);

export default router;
