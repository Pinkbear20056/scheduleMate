import Schedule from "../models/Schedule.js";
import authMiddleware from "../middleware/auth.js"

// router.get("/:id", authMiddleware, getFriendSchedule);
// router.post("/", authMiddleware, createSchedule);
// router.put("/:id", authMiddleware, updateSchedule);
// router.delete("/:id", authMiddleware, deleteSchedule);

export async function getScheduleById (req, res){
  const schedule = await Schedule.findById(req.params.id);

  if (!schedule) {
    return res.status(404).json({message: "Note not found"})
  }

  res.status(200).json(note);

};

// Course & Custom
export async function createSchedule (req, res) {
  const userId = req.user.id; // by middleware
  const { semester, courses, customs } = req.body;

  const existingSchedule = await Schedule.findOne({userId, semester});
  if (existingSchedule) {
    return res.status(400).json({ message: "Schedule for the semester already exists." });
  }

};

// can only update courses(courses, customs)
export async function updateSchedule (req, res) {
  const { courses, customs } = req.body;

  const updatedSchedule = await Schedule.findByIdAndUpdate(
    req.params.id,
    {courses,customs},
    {
      new: true,
    }
  );

  if (!updatedSchedule) {
    
  }
};


export async function deleteSchedule (req, res) {


};