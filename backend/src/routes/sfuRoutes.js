import express from "express";
import { getSfuSections } from "../controllers/sfuController.js"

const router = express.Router();

router.get("/sections", getSfuSections);

export default router;
