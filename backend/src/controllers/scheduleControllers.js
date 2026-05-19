import Schedule from "../models/Schedule.js";
import authMiddleware from "../middleware/auth.js"

// router.get("/:id", authMiddleware, getFriendSchedule);
// router.post("/", authMiddleware, createSchedule);
// router.put("/:id", authMiddleware, updateSchedule);
// router.delete("/:id", authMiddleware, deleteSchedule);

export async function getScheduleById (req, res){
  try {
    const schedule = await Schedule.findById(req.params.id);

  if (!schedule) {
    return res.status(404).json({message: "Schedule not found"})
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