import mongoose from "mongoose";

// semester
// sfuCourse - course api
// professor
// room

// customTime 
// startTime
// endTime

const courseBlockSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
    enum: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  },
  course: {
    type: String,
    required: false,
  },
  professor: {
    type: String,
    required: false,
  },
  room: {
    type: String,
    required: false,
  },
  startTime: {
    type: String, // "09:00"
    required: true,
  },
  endTime: {
    type: String, // "10:30"
    required: true,
  },
});

const customBlockSchema = new mongoose.Schema({
  day: {
    type: String,
    required: true,
    enum: ["Mon", "Tue", "Wed", "Thu", "Fri"],
  },
  title: {
    type: String,
    required: true,
  },
  content: {
    type: String,
    required: false,
  },
  startTime: {
    type: String, // "09:00"
    required: true,
  },
  endTime: {
    type: String, // "10:30"
    required: true,
  },
});

const scheduleSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    semester: {
      type: String,
      required: true, // "2025-Fall", "2026-Spring"
    },
    courses: [courseBlockSchema],   // Uni courses
    customs: [customBlockSchema],   // Custom blocks
  },
  { timestamps: true }
);

//One timetable per one semester
scheduleSchema.index({ userId: 1, semester: 1 }, { unique: true });

export default mongoose.model("Schedule", scheduleSchema);

