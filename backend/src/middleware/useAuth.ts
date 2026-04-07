import mongoose from "mongoose";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import user from "../models/user.js";
import type { Request, Response, NextFunction } from "express";
interface RequestWithUser extends Request {
  user?: any;
}

const useAuth = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  //   const authHeader = req.header["authorization"]; // lowercase!
  const authHeader = req.headers.authorization;
  if (!authHeader) {
    return res.status(401).json({ message: "Authorization header missing" });
  }
  const [scheme, token] = authHeader.split(" ");
  if (scheme !== "Bearer" || !token) {
    return res
      .status(401)
      .json({ message: "Authorization token is missing or wrong scheme " });
  }
  if (!process.env.JWT_SECRET) {
    return res.status(411).json({ signal: "Error", msg: "JWT Secret error" });
  }
  let data;
  try {
    data = jwt.verify(token, process.env.JWT_SECRET) as {
      id: string;
      email: string;
      tokenVersion: number;
    };
  } catch (error) {
    return res.status(401).json({ signal: "Error", msg: "token  is invalid" });
  }
  //to avoid string and obeject mismatch
  //get the user from the db
  const checkDataBase = await user.findOne({ _id: data.id });
  if (!checkDataBase) {
    return res
      .status(411)
      .json({ signal: "Error", msg: "user is not in database" });
  }
  //as the jwt are stateless when the user hit with old token
  //then the old token verion is different as we are incrementing with every login in DB
  if (data.tokenVersion !== checkDataBase.tokenVersion)
    return res.status(401).json({ msg: "Token invalidated" });
  console.log(checkDataBase.email.toLowerCase() + " " + data.email);
  if (checkDataBase.email.toLowerCase() !== String(data.email).toLowerCase()) {
    return res
      .status(403)
      .json({ signal: "Error", msg: "User is not authotrized" });
  }
  //now storing the user which is fetched from the database
  req.user = checkDataBase;
  next();
};
export default useAuth;
