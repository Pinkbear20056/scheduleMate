import express from "express";
import { getScheduleById, createSchedule, updateSchedule, deleteSchedule} from "../controllers/scheduleControllers.js"
import authMiddleware from "../middleware/auth.js"

const router = express.Router();

router.get("/:id", authMiddleware, getScheduleById);
router.post("/", authMiddleware, createSchedule);
router.put("/:id", authMiddleware, updateSchedule);
router.delete("/:id", authMiddleware, deleteSchedule);

export default router;