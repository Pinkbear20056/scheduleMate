import Friend from "../models/Friend.js"
import User from "../models/User.js"
import authMiddleware from "../middleware/auth.js"

// router.get("/search", authMiddleware, searchFriend);
// router.post("/request", authMiddleware, requestFriend);
// router.put("/:id/accept", authMiddleware, acceptFriend);
// router.get("/", authMiddleware, myFriendList);
// router.get("/requestList", authMiddleware, receivedFriendList);

export async function searchFriend(req, res) {
  // friend model에서는 2사람이 있는 데 어떻게 구별??
  try {
    const { email } = req.query;

    if (!email) {
      return res.status(400).json({ message: "Please provide email" });
    }

    // User 모델에서 이메일로 찾기 (Friend 모델 아님!)
    const user = await User.findOne({ email }).select("-password");

    if (!user) {
      return res.status(404).json({ message: "User not found" });
    }

    // 본인은 검색 결과에서 제외
    if (user._id.toString() === req.user.id) {
      return res.status(400).json({ message: "Cannot search yourself" });
    }

    res.status(200).json(user);
  } catch (error) {
    console.error("Error in searchFriend controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function requestFriend(req, res) {
  try {
      const { recipientId } = req.body;
      const requesterId = req.user.id;
  
      // 본인한테 요청 보내는지 체크
      if (requesterId === recipientId) {
        return res.status(400).json({ message: "Cannot send request to yourself" });
      }
  
      // 상대방 존재 여부 체크
      const recipient = await User.findById(recipientId);
      if (!recipient) {
        return res.status(404).json({ message: "User not found" });
      }
  
      // 이미 요청 보냈거나 친구인지 체크 (양방향)
      const existingFriend = await Friend.findOne({
        $or: [
          { requesterId, recipientId },
          { requesterId: recipientId, recipientId: requesterId },
        ],
      });
  
      if (existingFriend) {
        return res.status(409).json({ message: "Already friends or request already sent" });
      }
  
      // 친구 요청 생성 (status default: "pending")
      const friend = new Friend({ requesterId, recipientId });
      await friend.save();
  
      res.status(201).json({ message: "Friend request sent!", friend });
    } catch (error) {
      console.error("Error in requestFriend controller", error);
      res.status(500).json({ message: "Internal server error" });
    }
}

export async function acceptFriend(req, res) {
  try {
    const friend = await Friend.findById(req.params.id);

    if (!friend) {
      return res.status(404).json({ message: "Friend request not found" });
    }

    // 수락은 요청 받은 사람만 가능
    if (friend.recipientId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // 이미 수락된 요청인지 체크
    if (friend.status !== "pending") {
      return res.status(400).json({ message: "Already accepted" });
    }

    friend.status = "accepted";
    await friend.save();

    res.status(200).json({ message: "Friend request accepted!", friend });
  } catch (error) {
    console.error("Error in acceptFriend controller", error);
    res.status(500).json({ message: "Internal server error" });
  }

}

export async function myFriendList(req, res) {
  try {
    const friends = await Friend.find({
      $or: [
        { requesterId: req.user.id },
        { recipientId: req.user.id },
      ],
      status: "accepted",
    })
      .populate("requesterId", "-password")  // id → 유저 정보로 채우기
      .populate("recipientId", "-password");

    res.status(200).json(friends);
  } catch (error) {
    console.error("Error in myFriendList controller", error);
    res.status(500).json({ message: "Internal server error" });
  } 

}

export async function receivedFriendList(req, res) {
  try {
    const requests = await Friend.find({
      recipientId: req.user.id,  // 내가 받은 요청만
      status: "pending",
    }).populate("requesterId", "-password");  // 누가 보냈는지 유저 정보

    res.status(200).json(requests);
  } catch (error) {
    console.error("Error in receivedFriendList controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
  
}