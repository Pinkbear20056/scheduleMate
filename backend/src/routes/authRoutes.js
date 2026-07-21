import express from "express";
import { login, register, getUser, getAllUsers, getMe, updateMe } from "../controllers/authControllers.js"
import authMiddleware from "../middleware/auth.js"

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/me", authMiddleware, getMe);
router.put("/me", authMiddleware, updateMe);
router.get("/users", authMiddleware, getAllUsers);
router.get("/users/:id", authMiddleware, getUser);

export default router;
