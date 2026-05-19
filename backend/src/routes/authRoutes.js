import express from "express";
import { login, register, getUser, getAllUsers } from "../controllers/authControllers.js"

const router = express.Router();

router.post("/register", register);
router.post("/login", login);
router.get("/users", getAllUsers);
router.get("/users/:id", getUser);

export default router;