import express from "express";
import { connect } from "mongoose";
import { connectDB } from "./config/db.js";
import dotenv from "dotenv";
import rateLimiter from "./middleware/rateLimiter.js";
import authRoutes from "./routes/authRoutes.js";
import scheduleRoutes from "./routes/scheduleRoutes.js";
import friendRoutes from "./routes/friendRoutes.js"

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000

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

connectDB().then(()=>{
  app.listen(PORT, ()=>{
  console.log("Server started on PORT:", PORT);
  });
});


