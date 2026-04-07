import { Schema, model, Types } from "mongoose";
import { user } from "./user.js";
import crypto from "crypto";

export interface Brain {
  ownerId: Types.ObjectId;
  title: string;
  ownerName: string;
  description?: string;

  isShareable: {
    enabled: boolean;
    token?: string | undefined;
    canEdit: boolean;
  };

  isPublished: boolean; // for /explore

  createdOn: Date;
}

const brainSchema = new Schema<Brain>({
  ownerId: {
    type: Schema.Types.ObjectId,
    ref: "user",
    required: true,
    index: true,
  },
  ownerName: {
    type: String,
  },
  title: {
    type: String,
    required: true,
    trim: true,
  },

  description: {
    type: String || undefined,
    default: false,
  },

  isShareable: {
    enabled: {
      type: Boolean,
      default: false,
    },
    token: {
      type: String,
      index: true,
      sparse: true,
    },
    canEdit: {
      type: Boolean,
      default: false,
    },
  },

  isPublished: {
    type: Boolean,
    default: false,
    index: true,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});

export const brain = model<Brain>("Brain", brainSchema);
export default brain;
