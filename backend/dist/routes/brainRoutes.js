import express from "express";
import { create } from "../controllers/brainControllers.js";
import { updateBrain } from "../controllers/brainControllers.js";
import { getBrain } from "../controllers/brainControllers.js";
import { getBrainDetails } from "../controllers/brainControllers.js";
import { updatePublish } from "../controllers/brainControllers.js";
import { deleteBrain } from "../controllers/brainControllers.js";
import { getBrains } from "../controllers/brainControllers.js";
import { getBrainsCards } from "../controllers/brainControllers.js";
import useAuth from "../middleware/useAuth.js";
//initalize router
const router = express.Router();
//protected routes
router.post("/createbrain", useAuth, create);
router.patch("/update-brain/:brainId", useAuth, updateBrain);
router.get("/get-brains", useAuth, getBrain);
router.get("/get-brains/:brainId", useAuth, getBrainDetails);
router.patch("/publish", useAuth, updatePublish);
router.delete("/delete/:brainId", useAuth, deleteBrain);
//unprotected routes
router.get("/brain", getBrains);
router.get("/brain/:brainId", getBrainsCards);
export default router;
//# sourceMappingURL=brainRoutes.js.map