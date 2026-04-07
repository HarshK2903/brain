import mongoose from "mongoose";
import { Schema, model, Document } from "mongoose";
import { isCommaListExpression } from "typescript";
const userData = new Schema({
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
userData.methods.comparePassword = async function (pass) {
    return pass === this.password;
};
userData.methods.comapreOTP = async function (otp) {
    return otp == this.resetPasswordOTP;
};
export const user = model("User", userData);
export default user;
//# sourceMappingURL=user.js.map