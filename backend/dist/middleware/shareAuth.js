import { brain } from "../models/brain.js";
const shareAuth = async (req, res, next) => {
    try {
        const token = req.headers["x-share-token"];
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
    }
    catch (err) {
        return res.status(500).json({ msg: "Share access check failed" });
    }
};
export default shareAuth;
//# sourceMappingURL=shareAuth.js.map