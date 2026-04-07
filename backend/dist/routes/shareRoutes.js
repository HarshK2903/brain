import express from "express";
import useAuth from "../middleware/useAuth.js";
import { enableShareBrain } from "../controllers/shareControllers.js";
import { toggleEdit } from "../controllers/shareControllers.js";
import { getSharedBrain } from "../controllers/shareControllers.js";
import { disableShareBrain } from "../controllers/shareControllers.js";
import { DiagnosticCategory } from "typescript";
//initalize the router
const router = express.Router();
//protected route
//enabling share get the token to check for database
router.post("/enable/:brainId", useAuth, enableShareBrain);
//required a body flag
router.patch("/edit/:brainId", useAuth, toggleEdit);
router.patch("/disbale/:brainId", useAuth, disableShareBrain);
//unprotected route
//give the brains with the token to the user
router.get("/brain/:token", getSharedBrain);
export default router;
//# sourceMappingURL=shareRoutes.js.map