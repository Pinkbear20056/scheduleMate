import Schedule from "../models/Schedule.js";
import User from "../models/User.js";
import Friend from "../models/Friend.js";
import authMiddleware from "../middleware/auth.js"

// router.get("/:id", authMiddleware, getFriendSchedule);
// router.post("/", authMiddleware, createSchedule);
// router.put("/:id", authMiddleware, updateSchedule);
// router.delete("/:id", authMiddleware, deleteSchedule);

// list a user's semesters (self or accepted friend only)
export async function getUserSemesters (req, res) {
  try {
    const { userId } = req.params;

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (userId !== req.user.id) {
      const isFriend = await Friend.findOne({
        status: "accepted",
        $or: [
          { requesterId: req.user.id, recipientId: userId },
          { requesterId: userId, recipientId: req.user.id },
        ],
      });
      if (!isFriend) {
        return res.status(403).json({ message: "Unauthorized" });
      }
    }

    const semesters = await Schedule.find({ userId }).select("semester").sort({ semester: -1 });
    res.status(200).json(semesters);
  } catch (error) {
    console.error("Error in getUserSemesters controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

// fetch by userId (self or accepted friend only) since the frontend has no way to know a schedule's own _id
export async function getScheduleByUserId (req, res) {
  try {
    const { userId } = req.params;
    const { semester } = req.query;

    const targetUser = await User.findById(userId);
    if (!targetUser) {
      return res.status(404).json({ message: "User not found" });
    }

    if (userId !== req.user.id) {
      const isFriend = await Friend.findOne({
        status: "accepted",
        $or: [
          { requesterId: req.user.id, recipientId: userId },
          { requesterId: userId, recipientId: req.user.id },
        ],
      });
      if (!isFriend) {
        return res.status(403).json({ message: "Unauthorized" });
      }
    }

    const query = semester ? { userId, semester } : { userId };
    const schedule = semester
      ? await Schedule.findOne(query)
      : await Schedule.findOne(query).sort({ updatedAt: -1 });

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Error in getScheduleByUserId controller", error);
    res.status(500).json({ message: "Internal server error" });
  }
}

export async function getScheduleById (req, res){
  try {
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({message: "Schedule not found"})
    }

    // Added: Only the user can see their own schedule
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    res.status(200).json(schedule);
  } catch (error) {
    console.error("Error in getScheduleById controller", error);
    res.status(500).json({message: "Internal server error"});
  }

};

// Course & Custom
export async function createSchedule (req, res) {
  try { 
    const userId = req.user.id; // by middleware
    const { semester, courses, customs } = req.body;

  // Don't allow user to create multiple schedules in a semester
    const existingSchedule = await Schedule.findOne({userId, semester});
    if (existingSchedule) {
      return res.status(409).json({message: "Schedule already exsits"});
    }

    const schedule = new Schedule({ userId, semester, courses, customs });
    const savedSchedule = await schedule.save();
    res.status(201).json({message: "Schedule created successfully!"});

  } catch (error) {
    console.error("Error in createSchedule controller", error);
    res.status(500).json({message: "Internal server error"});
  }

};

// can only update courses(courses, customs)
// add, update, delete the blocks in schedule
export async function updateSchedule (req, res) {
  try {
    // find specific schedule logic
    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    // authorizing
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // updating logic
    const { courses, customs } = req.body;

    schedule.courses = courses;
    schedule.customs = customs;
    const updatedSchedule = await schedule.save();

    res.status(200).json({ message: "Schedule updated successfully!" });

    // const updatedSchedule = await Schedule.findByIdAndUpdate(
    //   req.params.id,  // by middleware
    //   {courses,customs},
    //   {
    //     new: true,
    //   }
    // );
    // if (!updatedSchedule) {
    //   return res.status(404).json({message: "Schedule not found"});
    // }

  } catch (error) {
    console.error("Error in updateSchedule controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};

// deleting entire schedule
export async function deleteSchedule (req, res) {
  try {

    const schedule = await Schedule.findById(req.params.id);

    if (!schedule) {
      return res.status(404).json({ message: "Schedule not found" });
    }

    // authorizing
    if (schedule.userId.toString() !== req.user.id) {
      return res.status(403).json({ message: "Unauthorized" });
    }

    // delete from the already founded object
    await schedule.deleteOne();
    res.status(200).json({message: "Schedule deleted successfully!"});

    // const deletedSchedule = await Schedule.findByIdAndDelete(req.params.id);

    // if (!deletedSchedule)
    //     return res.status(404).json({message: "Schedule not found"})

    // res.json({message: "Schedule deleted successfully!"});

  } catch (error) {
    console.error("Error in deleteSchedule controller", error);
    res.status(500).json({message: "Internal server error"});
  }
};