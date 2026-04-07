import mongoose from "mongoose";
import { Schema, model, Document } from "mongoose";
import { isCommaListExpression } from "typescript";
export interface IUserData extends Document {
  name: string;
  email: string;
  password: string;
  resetPasswordOTP?: string | undefined;
  otpExpiry?: Date | undefined;
  tokenVersion: number;
  createdOn: Date;
  comparePassword(pass: string): Promise<boolean>;
  comapreOTP(pass: string): Promise<boolean>;
}

const userData = new Schema<IUserData>({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
  },
  password: {
    type: String,
    required: true,
  },
  resetPasswordOTP: {
    type: String,
    createdAt: {
      type: Date,
      default: Date.now,
      expires: 300, // Time in seconds (300s = 5 minutes)
    },
  },
  otpExpiry: {
    type: String,
  },
  tokenVersion: {
    type: Number,
    default: 0,
  },
  createdOn: {
    type: Date,
    default: Date.now,
  },
});
userData.methods.comparePassword = async function (pass: string) {
  return pass === this.password;
};
userData.methods.comapreOTP = async function (otp: string) {
  return otp == this.resetPasswordOTP;
};
export const user = model("User", userData);
export default user;
