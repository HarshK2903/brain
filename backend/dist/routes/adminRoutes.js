import express from "express";
import { login } from "../controllers/adminControllers.js";
import { signup } from "../controllers/adminControllers.js";
import { name } from "../controllers/adminControllers.js";
import { forgetpassword } from "../controllers/adminControllers.js";
import useAuth from "../middleware/useAuth.js";
import { verify } from "../controllers/adminControllers.js";
import { resetpassword } from "../controllers/adminControllers.js";
//staring the router
const router = express.Router();
//handling the unprotected route
router.post("/login", login);
router.post("/signup", signup);
//forgeting passowrd
router.post("/forgetpassword", forgetpassword);
router.post("/verify", verify);
router.post("/resetpassword", resetpassword);
//protected routed
router.patch("/username", useAuth, name);
export default router;
//# sourceMappingURL=adminRoutes.js.map