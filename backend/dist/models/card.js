import mongoose, { Types } from "mongoose";
import { brain } from "./brain.js";
import { Schema, model, Document } from "mongoose";
const cardSchema = new Schema({
    brainId: {
        type: Schema.Types.ObjectId,
        ref: "brain",
        required: true,
    },
    title: {
        type: String,
        required: true,
    },
    type: {
        type: String,
        enum: ["document", "image", "link"],
        required: true,
    },
    content: { type: Schema.Types.Mixed, required: true },
    createdOn: {
        type: Date,
        default: Date.now,
    },
});
export const CardModel = model("Card", cardSchema);
//# sourceMappingURL=card.js.map