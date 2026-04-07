import { brain } from "../models/brain.js";
import { CardModel } from "../models/card.js";
//creating the brain of the user
const create = async (req, res) => {
    //get the title and description from the body
    // and auth
    try {
        const { title, description } = req.body;
        if (!title || title.trim() === "") {
            return res.status(403).json({ signal: "Error", msg: "title is empty" });
        }
        //we would be getting the id of the user
        //from req.user which would help in finding the brain
        //of that user
        const newbrainDb = await new brain({
            //pointing the db value to that user
            ownerId: req.user._id,
            ownerName: req.user.name,
            title: title,
            description: description,
        });
        await newbrainDb.save();
        return (res
            .status(200)
            //sendint he brain in response
            .json({ signal: "succes", msg: "Brain Added", brain: newbrainDb }));
    }
    catch (error) {
        return res.status(400).json({ signal: "error", msg: "Server error" });
    }
};
//updating the brain of the user
const updateBrain = async (req, res) => {
    //geting the titl ans descriiption in body
    try {
        //we have 3 fields in body titel,des,checkbox(publish)
        const { title, description, isPublished } = req.body;
        //user the brainid which is got from the getbrains
        const { brainId } = req.params;
        //we will be sending the brain id with the url
        if (!title || title.trim() === "") {
            return res.status(401).json({ signal: "Error", msg: "title is empty" });
        }
        //we want to update the db
        const checkBrainDb = await brain.findOne({ _id: brainId });
        if (!checkBrainDb) {
            return res.status(404).json({ signal: "error", msg: "Brain not found" });
        }
        // Only the owner can update
        if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ signal: "error", msg: "Unauthorized" });
        }
        if (title)
            checkBrainDb.title = title;
        if (description)
            checkBrainDb.description = description;
        if (typeof isPublished === "boolean")
            checkBrainDb.isPublished = isPublished;
        await checkBrainDb.save();
        return res
            .status(200)
            .json({ signal: "success", msg: "Brain updated", checkBrainDb });
    }
    catch (error) {
        return res.status(500).json({ signal: "error", msg: "server error" });
    }
};
//get all the brain of the req.user._id users
const getBrain = async (req, res) => {
    //get the all the brains of user
    try {
        //geting the user id
        const { _id } = req.user;
        //storing all the brain of that user
        try {
            const checkBrainDb = await brain.find({ ownerId: _id }).sort({
                createdOn: -1,
            });
            return res.status(200).json({
                signal: "success",
                msg: "Sending the Data",
                //sending this all the brains so that update,delete can occur of brains in db
                brains: checkBrainDb,
            });
        }
        catch (error) {
            return res
                .status(401)
                .json({ signal: "error", msg: "Cannot get data from db" });
        }
    }
    catch (error) {
        res.status(500).json({ signal: "error", msg: "server error" });
    }
};
//get one brain by id
const getBrainDetails = async (req, res) => {
    try {
        //get the brain id from the url
        const { brainId } = req.params;
        try {
            const checkBrainDb = await brain.findOne({ _id: brainId });
            if (!checkBrainDb) {
                return res
                    .status(404)
                    .json({ signal: "error", msg: "Brain not found" });
            }
            // Check if the logged-in user is the owner
            if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
                return res.status(403).json({ signal: "error", msg: "Unauthorized" });
            }
            return res.status(200).json({
                signal: "success",
                msg: "Sending the one Data",
                //sending this single brains
                //return only the specific brain
                //used when the user clicks the brain this will the show the top with title,des
                brain: checkBrainDb,
            });
        }
        catch (error) {
            return res
                .status(401)
                .json({ signal: "error", msg: "Cannot get data from db" });
        }
    }
    catch (error) {
        res.status(500).json({ signal: "error", msg: "server error" });
    }
};
//to enable publish for other users
const updatePublish = async (req, res) => {
    //get the brain id from the
    try {
        //get the brain id from the url
        //sending the brainId in the body
        //ans the method
        //can take the brain id through url
        // const {urlBrainId}
        const { brainId } = req.body;
        const { isPublished } = req.body;
        const checkBrainDb = await brain.findById(brainId);
        if (!checkBrainDb)
            return res.status(404).json({ message: "Brain not found" });
        if (checkBrainDb.ownerId.toString() !== req.user._id.toString()) {
            return res.status(403).json({ message: "Unauthorized" });
        }
        //changing the value of publish
        if (typeof isPublished === "boolean") {
            checkBrainDb.isPublished = isPublished;
            await checkBrainDb.save();
        }
        return res.status(200).json({
            message: "Brain updated successfully",
            brainId: checkBrainDb._id,
            checkBrainDb,
        });
    }
    catch (error) {
        res.status(500).json({ signal: "error", msg: "server error" });
    }
};
//to delete the brain
const deleteBrain = async (req, res) => {
    try {
        //geting the delete form the params
        //brains->openBrain->setOtpion Delete(using context)
        const { brainId } = req.params;
        if (!brainId) {
            return res
                .status(401)
                .json({ signal: "error", msg: "id must be provided" });
        }
        const checKBrainDb = await brain.findByIdAndDelete({ _id: brainId });
        if (!checKBrainDb) {
            return res
                .status(401)
                .json({ signal: "Error", msg: "Cannot find Brain with Id" });
        }
        return res
            .status(200)
            .json({ signal: "Success", msg: "Brain Deleted Succesfully" });
    }
    catch (error) {
        return res
            .status(500)
            .json({ signal: "error", msg: "Server is not running" });
    }
};
// unprotected route
//get all the published brains
const getBrains = async (req, res) => {
    try {
        const brains = await brain.find({ isPublished: true });
        if (!brains) {
            return res
                .status(411)
                .json({ signal: "error", msg: "cannot find in db" });
        }
        return res
            .status(200)
            .json({ signal: "success", msg: "data sent", brain: brains });
    }
    catch (error) {
        return res.status(500).json({ signal: "error", msg: "server problem" });
    }
};
//get the published brains cards by knowing the brain id of that brain so that we can get the brain with that id
const getBrainsCards = async (req, res) => {
    try {
        const { brainId } = req.params;
        if (!brainId) {
            return res
                .status(400)
                .json({ signal: "error", msg: "brainId is required" });
        }
        const brainDoc = await brain.findOne({ _id: brainId });
        if (!brainDoc) {
            return res
                .status(404)
                .json({ signal: "error", msg: "Brain not found with the provided id" });
        }
        if (!brainDoc.isPublished) {
            return res
                .status(403)
                .json({ signal: "error", msg: "Brain is not published" });
        }
        const cards = await CardModel.find({ brainId: brainDoc._id });
        if (cards.length === 0) {
            if (cards.length === 0) {
                return res.status(200).json({
                    signal: "success",
                    msg: "No cards found for this brain",
                    brain: brainDoc,
                    cards: [],
                });
            }
        }
        return res.status(200).json({
            signal: "Success",
            msg: "Data sent successfully",
            brain: brainDoc,
            cards: cards,
        });
    }
    catch (error) {
        console.error(error);
        return res
            .status(500)
            .json({ signal: "error", msg: "Server error, please try again later" });
    }
};
export { create, updateBrain, getBrain, getBrainDetails, updatePublish, deleteBrain, getBrains, getBrainsCards, };
//# sourceMappingURL=brainControllers.js.map