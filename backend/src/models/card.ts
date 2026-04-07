import mongoose, { Types } from "mongoose";
import { brain } from "./brain.js";
import { Schema, model, Document } from "mongoose";

export interface Card {
  brainId: Types.ObjectId;
  title: string;
  type: "document" | "image" | "link";
  content: any;
  createdOn: Date;
}

const cardSchema = new Schema<Card>({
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

export const CardModel = model<Card>("Card", cardSchema);
