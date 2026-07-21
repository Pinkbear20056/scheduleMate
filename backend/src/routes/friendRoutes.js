import express from "express";
import { searchFriend, requestFriend, acceptFriend, myFriendList, receivedFriendList } from "../controllers/friendController.js"
import authMiddleware from "../middleware/auth.js"

const router = express.Router();

router.get("/search", authMiddleware, searchFriend);
router.post("/request", authMiddleware, requestFriend);
router.put("/:id/accept", authMiddleware, acceptFriend);
router.get("/", authMiddleware, myFriendList);
router.get("/requestList", authMiddleware, receivedFriendList);


export default router;
