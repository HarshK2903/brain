import mongoose from "mongoose";
import { Schema, model } from "mongoose";
const userPost = new Schema({
    name: {
        type: String,
        required: true,
    },
    data: {
        type: String,
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "user",
    },
});
export const posts = model("data", userPost);
export default posts;
//# sourceMappingURL=data.js.map