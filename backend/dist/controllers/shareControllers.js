import express from "express";
import { brain } from "../models/brain.js";
import { user } from "../models/user.js";
import { CardModel } from "../models/card.js";
import { generateToken } from "../utils/tokenGenerate.js";
import { findConfigFile } from "typescript";
//enabling sharing only
//by default edit is off
const enableShareBrain = async (req, res) => {
    //taking brain id from the url
    //and enabling share for others
    const userId = req.user.email;
    const { brainId } = req.params;
    if (!brainId) {
        return res.status(403).json({ signal: "Error", msg: "brain id is empty" });
    }
    const checkBrainDb = await brain.findOne({ _id: brainId });
    if (!checkBrainDb) {
        return res.status(411).json({ signal: "error", msg: "cannot find brain " });
    }
    if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
        return res
            .status(403)
            .json({ signal: "error", msg: "user is not associate to id" });
    }
    //generating token and putting in brain document
    if (!checkBrainDb.isShareable.token)
        checkBrainDb.isShareable.token = generateToken();
    checkBrainDb.isShareable.enabled = true;
    await checkBrainDb.save();
    return res.status(200).json({
        signal: "success",
        msg: "Share Enabled",
        url: `${process.env.FRONTEND_URL}/share/brain/${checkBrainDb.isShareable.token}`,
        token: checkBrainDb.isShareable.token,
        canEdit: checkBrainDb.isShareable.canEdit,
    });
    //this url has the token with it it get stored in the local storage when an edit method is called
    //this token is taken
};
//enabling the editing option if sharing is on
const toggleEdit = async (req, res) => {
    //getting the brainId from the params and the flag
    const { brainId } = req.params;
    const { flag } = req.body;
    if (!brainId) {
        return res.status(403).json({ signal: "Error", msg: "brain id is empty" });
    }
    if (typeof flag !== "boolean") {
        return res.status(411).json({ signal: "error", msg: "should be boolean" });
    }
    const checkBrainDb = await brain.findOne({ _id: brainId });
    if (!checkBrainDb) {
        return res.status(411).json({ signal: "error", msg: "cannot find brain " });
    }
    if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
        return res
            .status(403)
            .json({ signal: "error", msg: "user is not associate to id" });
    }
    //checking if share is enable
    if (!checkBrainDb.isShareable.enabled) {
        return res
            .status(401)
            .json({ signal: "error", msg: "sharing is disable or token missing" });
    }
    if (typeof flag === "boolean") {
        checkBrainDb.isShareable.canEdit = flag;
        await checkBrainDb.save();
    }
    return res.status(200).json({
        signal: "success",
        msg: flag ? "permission granted" : "premission Taken",
    });
};
//disable sharing option
const disableShareBrain = async (req, res) => {
    //taking brain id from the url
    //and disabling share for others
    const { brainId } = req.params;
    if (!brainId) {
        return res.status(403).json({ signal: "Error", msg: "brain id is empty" });
    }
    const checkBrainDb = await brain.findOne({ _id: brainId });
    if (!checkBrainDb) {
        return res.status(411).json({ signal: "error", msg: "cannot find brain " });
    }
    if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
        return res
            .status(403)
            .json({ signal: "error", msg: "user is not associate to id" });
    }
    checkBrainDb.isShareable.enabled = false;
    checkBrainDb.isShareable.token = undefined;
    checkBrainDb.isShareable.canEdit = false;
    await checkBrainDb.save();
    return res.status(200).json({
        signal: "success",
        msg: "Share Disable",
    });
    //this url has the token with it it get stored in the local storage when an edit method is called
    //this token is taken
};
//get the shared Enable brain to the user
const getSharedBrain = async (req, res) => {
    //get token fromt the params to check whether the brain has token and share is enable on not
    const { token } = req.params;
    if (!token) {
        return res.status(411).json({ signal: "error", msg: "Brain is empty" });
    }
    const checkBrainDb = await brain.findOne({
        "isShareable.enabled": true,
        "isShareable.token": token,
    });
    if (!checkBrainDb) {
        return res
            .status(401)
            .json({ signal: "error", msg: "Cannot the brain in db" });
    }
    if (!checkBrainDb.isShareable.enabled) {
        return res
            .status(402)
            .json({ signal: "error", msg: "editing is not enabled" });
    }
    if (!checkBrainDb.isShareable.token) {
        return res
            .status(403)
            .json({ signal: "error", msg: "Token in not present in db" });
    }
    const cards = await CardModel.find({ brainId: checkBrainDb._id });
    if (!cards) {
        return res.status(403).json({ signal: "error", msg: "cannot find cards" });
    }
    return res.status(200).json({
        signal: "success",
        msg: "Data sent",
        brain: {
            id: checkBrainDb._id,
            title: checkBrainDb.title,
            description: checkBrainDb.description,
            ownerName: checkBrainDb.ownerName,
            canEdit: checkBrainDb.isShareable.canEdit,
        },
        cards,
    });
};
export { enableShareBrain, toggleEdit, disableShareBrain, getSharedBrain };
//# sourceMappingURL=shareControllers.js.map