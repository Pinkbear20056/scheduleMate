import express from "express";
import cors from "cors";
import { connect } from "mongoose";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import authRoutes from "./routes/authRoutes.js";
import scheduleRoutes from "./routes/scheduleRoutes.js";
import friendRoutes from "./routes/friendRoutes.js"
import sfuRoutes from "./routes/sfuRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000

app.use(cors({
  origin: ["http://localhost:5173", "http://127.0.0.1:5173", process.env.FRONTEND_URL].filter(Boolean),
}));
app.use(express.json());
app.use(rateLimiter);

// our simple custom middleware
app.use((req,res,next)=>{
  console.log(`Request method is ${req.method} & Req URL is ${req.url}`);
  next();
})

app.use("/api/auth", authRoutes); // login & register logic
app.use("/api/schedules", scheduleRoutes); // schedule CRUD
app.use("/api/friends", friendRoutes);  // friend adding logic
app.use("/api/sfu", sfuRoutes);  // SFU course data proxy

connectDB().then(()=>{
  app.listen(PORT, ()=>{
  console.log("Server started on PORT:", PORT);
  });
});


