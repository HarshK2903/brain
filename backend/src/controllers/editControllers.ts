import express from "express";
import type { Request, Response } from "express";
import { brain } from "../models/brain.js";
import { CardModel } from "../models/card.js";

interface RequestWithUser extends Request {
  user?: any;
}

//verify that the user is auth to edit
const verifyShareAccess = async (req: RequestWithUser, res: Response) => {
  //get the token from the params
  const { token } = req.params;
  if (!token) {
    return res.status(403).json({ signal: "error", msg: "token is empty" });
  }
  //got from the middleware
  if (!req.user) {
    return res.status(401).json({ msg: "Authentication required" });
  }

  const checkBrainDb = await brain.findOne({
    "isShareable.token": token,
    "isShareable.enabled": true,
  });

  if (!checkBrainDb) {
    return res.status(404).json({ msg: "Invalid or expired share link" });
  }

  if (!checkBrainDb.isShareable.canEdit) {
    return res.status(403).json({ msg: "Edit access disabled by owner" });
  }
  return res.status(200).json({
    signal: "success",
    msg: "Edit access Granted",
    brainId: checkBrainDb._id,
    userId: req.user._id,
    canEdit: true,
  });
};

export { verifyShareAccess };
