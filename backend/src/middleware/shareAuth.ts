import type { Request, Response, NextFunction } from "express";
import { brain } from "../models/brain.js";

interface RequestWithUser extends Request {
  user?: any;
}

const shareAuth = async (
  req: RequestWithUser,
  res: Response,
  next: NextFunction,
) => {
  try {
    const token = req.headers["x-share-token"] as string;

    if (!token) {
      return res.status(401).json({ msg: "Share token required" });
    }

    if (!req.user) {
      return res.status(401).json({ msg: "Authentication required" });
    }

    const brainDoc = await brain.findOne({
      "isShareable.token": token,
      "isShareable.enabled": true,
      "isShareable.canEdit": true,
    });

    if (!brainDoc) {
      return res.status(403).json({ msg: "No edit permission" });
    }

    // Attach brainId for controller usage
    req.body.brainId = brainDoc._id;

    next();
  } catch (err) {
    return res.status(500).json({ msg: "Share access check failed" });
  }
};

export default shareAuth;
