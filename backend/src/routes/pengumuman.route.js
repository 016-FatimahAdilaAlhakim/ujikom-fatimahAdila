import express from "express";
import {
  getAllPengumuman,
  createPengumuman,
  updatePengumuman,
  deletePengumuman,
} from "../controllers/pengumuman.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Semua user bisa lihat pengumuman
router.get("/", verifyToken(["admin","siswa"]), getAllPengumuman);

// Admin only
router.post("/", verifyToken(["admin"]), createPengumuman);
router.put("/:id", verifyToken(["admin"]), updatePengumuman);
router.delete("/:id", verifyToken(["admin"]), deletePengumuman);

export default router;
