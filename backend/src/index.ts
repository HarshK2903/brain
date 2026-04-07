import express from "express";
import type { Request, Response, NextFunction } from "express";
import user from "./models/user.js";
import jwt from "jsonwebtoken";
import connectDB from "./db/db.js";
import dotenv from "dotenv";
import cors from "cors";
import adminRouter from "./routes/adminRoutes.js";
import brainRouter from "./routes/brainRoutes.js";
import shareRouter from "./routes/shareRoutes.js";
import editRouter from "./routes/editRoutes.js";
dotenv.config({
  path: "./env",
});
//connecting the database
connectDB();
//initializeaion of app
const app = express();
//middleware
function log(req: Request, res: Response, next: NextFunction) {
  console.log(new Date());
  console.log(req.method);
  console.log(req.url);
  next();
}
app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
  }),
);
app.use(express.json());
app.use(log);

// const createUser = async () => {
//   const email: string = "harsh1@gmail.com";

//   const existingUser = await user.findOne({ email });
//   if (existingUser) {
//     // throw new Error(`User with email ${email} already exists`);
//     console.log(`User with email ${email} already exists`);
//     return;
//   }
//   const newUser = new user({
//     name: "Harsh Kumar",
//     email: email,
//     password: "Harsh@123",
//   });
//   console.log("updated");
//   await newUser.save();
//   return newUser;
// };
// const createData = async () => {
//   const user = await createUser();
// };

// createData();
//routes
app.get("/api/health", (req: Request, res: Response) => {
  return res.status(200).json({
    signal: "Success",
    msg: "Server is Running ",
    Date: `${new Date()}`,
  });
});
//admin routes
app.use("/api/admin", adminRouter);
//brain routes
app.use("/api/brain", brainRouter);
//sharing routes
app.use("/api/share", shareRouter);
//edit routes
app.use("/api/edit", editRouter);

app.get("/", (req, res) => {
  console.log("Startt");
  res.send("helo");
});
app.listen(3000, () => {
  console.log("Server is Running");
});
