import mongoose from "mongoose";

const friendSchema = new mongoose.Schema(
  {
    requesterId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    }, 
    recipientId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    status: {
      type: String, 
      enum: ["pending", "accepted"], 
      default: "pending",
      required: true,
    },
  },
  { timestamps: true }
);

export default mongoose.model("Friend", friendSchema);

// eum: restricting the accpetable values
// using email to find someone and request