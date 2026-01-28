import express from "express";
import { getAllUsers, createUser, updateUser, deleteUser } from "../controllers/user.controller.js";
import { verifyToken } from "../middlewares/auth.middleware.js";

const router = express.Router();

// Admin only
router.get("/", verifyToken(["admin"]), getAllUsers);
router.post("/", verifyToken(["admin"]), createUser);
router.put("/:id", verifyToken(["admin"]), updateUser);
router.delete("/:id", verifyToken(["admin"]), deleteUser);

export default router;
