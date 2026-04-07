import express from "express";
import { verifyShareAccess } from "../controllers/editControllers.js";
import useAuth from "../middleware/useAuth.js";
import shareAuth from "../middleware/shareAuth.js";
const router = express.Router();
//protected route
//this verify that the auth user is able to acces the brain or not
router.post("/verify/:token", useAuth, verifyShareAccess);
export default router;
//# sourceMappingURL=editRoutes.js.map