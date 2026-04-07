import express from "express";
import { isExclamationToken, setOriginalNode, SignatureKind, validateLocaleAndSetLanguage, } from "typescript";
import user from "../models/user.js";
import jwt from "jsonwebtoken";
import dotenv from "dotenv";
import { emailService } from "../utils/emailService.js";
import { generateOTP } from "../utils/otpGenerate.js";
dotenv.config();
//login enddpoint
const login = async (req, res) => {
    try {
        const username = req.body.email;
        const password = req.body.password;
        //checking the pasword
        function passCheck(password) {
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;
            return passwordRegex.test(password);
        }
        if (!passCheck(password)) {
            return res
                .status(411)
                .json({ signal: "Error", msg: "Invalid password form" });
        }
        const email = { email: username };
        //getting the document of the user
        //validating user
        const validate = await user.findOne(email);
        if (!validate) {
            return res
                .status(403)
                .json({ signal: "Error", msg: "Invalid Email or Password" });
        }
        //validating password
        const userPassCheck = await validate.comparePassword(password);
        if (!userPassCheck) {
            return res
                .status(403)
                .json({ signal: "Error", msg: "Invalid Email or Password" });
        }
        //generating jwt
        if (!process.env.JWT_SECRET) {
            throw new Error("JWT_SECRET is not defined");
        }
        validate.tokenVersion += 1;
        await validate.save();
        const token = jwt.sign({
            id: validate._id.toString(),
            email: validate.email,
            tokenVersion: validate.tokenVersion,
        }, process.env.JWT_SECRET, {
            expiresIn: "1d",
        });
        console.log(`user logged in! email ${validate.email}`);
        // emailService.sendResetSuccessMail(validate.email);
        return res.status(200).json({
            signal: "Success",
            mail: "true",
            msg: "Login Succesfull",
            token: token,
        });
    }
    catch (error) {
        res.status(500).json({
            signal: "Error",
            message: "server Error",
        });
    }
};
//signup endpoint
const signup = async (req, res) => {
    try {
        const { name, email, password } = req.body;
        //if fields are empty;
        if (!name || !email || !password) {
            return res.status(411).json({ signal: "error", msg: "fields are empty" });
        }
        //checking the pasword
        function passCheck(password) {
            const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*[^A-Za-z0-9]).{8,}$/;
            return passwordRegex.test(password);
        }
        //check for same same email in db
        const userCheck = await user.findOne({ email });
        if (userCheck) {
            return res
                .status(409)
                .json({ signal: "Error", msg: "User already exist" });
        }
        if (!passCheck(password)) {
            return res
                .status(411)
                .json({ signal: "Error", msg: "Invalid password form" });
        }
        //creating new user
        const newuser = new user({
            name: name,
            email: email,
            password: password,
        });
        console.log(`user added ${name} email ${email}`);
        await newuser.save();
        return res
            .status(200)
            .json({ signal: "Success", msg: "User Added Succesfully" });
    }
    catch (error) {
        res.status(403).json({
            signal: "Error",
            msg: "Server errors",
        });
    }
};
//changing the name
const name = async (req, res) => {
    //taking the id the params
    //taking the name to be updated in the body
    const { name } = req.body;
    //taking the req.user.id from the auth middleware which we get
    const userId = req.user._id;
    try {
        const data = await user.findByIdAndUpdate(userId, { name }, 
        //returns the updated fields ans run schema checks on the DB
        { new: true, runValidators: true });
        return res
            .status(200)
            .json({ signal: "Success", msg: "name changed succesfully" });
    }
    catch (error) {
        return res.status(500).json({ signal: "Error", msg: "Server Error" });
    }
};
//hitting forgat password
const forgetpassword = async (req, res) => {
    //get the email from the body
    const { email } = req.body;
    try {
        const checkUser = await user.findOne({ email });
        if (!checkUser) {
            return res
                .status(405)
                .json({ signal: "error", msg: "Cannot find user with email" });
        }
        const otp = generateOTP();
        //otp is genereated
        checkUser.resetPasswordOTP = String(otp);
        checkUser.otpExpiry = new Date(Date.now() + 10 * 60 * 1000); // 10 min expiry
        //otp saved in db
        checkUser.save();
        //otp sent to mail
        await emailService.sendOTPMail(email, otp);
        console.log(otp);
        return res
            .status(200)
            .json({ signal: "Success", msg: "found user otp sent" });
    }
    catch (error) {
        return res
            .status(501)
            .json({ signal: "error", msg: "Server is not Running/error" });
    }
};
//verifing the otp
const verify = async (req, res) => {
    //geting the email and otp from the body when the clicks on forget password
    //forget(give otp)  ->  verify(if true then in 5 min window change pas) ->  reset password
    const { email, otp } = req.body;
    try {
        //checking otp
        const checkUser = await user.findOne({ email });
        if (!checkUser || !checkUser.resetPasswordOTP || !checkUser.otpExpiry)
            return res
                .status(400)
                .json({ signal: "error", message: "OTP not requested" });
        if (checkUser.otpExpiry < new Date()) {
            checkUser.resetPasswordOTP = undefined;
            checkUser.otpExpiry = undefined;
            return res
                .status(400)
                .json({ signal: "error", message: "OTP expired!!" });
        }
        const valid = await checkUser.comapreOTP(otp);
        if (!valid) {
            return res.status(403).json({ signal: "error", msg: "Otp is incorrect" });
        }
        if (!process.env.JWT_SECRET) {
            return res.status(403).json({ signal: "error", msg: "JWT Error" });
        }
        //we are haing the reset token giving back to frontend for reseting the password valid for 5 min
        const resetToken = jwt.sign({ email }, process.env.JWT_SECRET, {
            expiresIn: "10m",
        });
        checkUser.resetPasswordOTP = undefined;
        checkUser.otpExpiry = undefined;
        checkUser.save();
        //we will get back a token whihc is valid for reseting password for 15 min
        return (res
            .status(200)
            //giving back the reset token which is valid for 5 min for reseting the password
            .json({ signal: "error", msg: "Otp is correct", resetToken }));
    }
    catch (error) {
        return res
            .status(501)
            .json({ signal: "error", msg: "Server is not Running/error" });
    }
};
//reseting password
const resetpassword = async (req, res) => {
    //get the password from the user to update
    const { password, resetToken } = req.body;
    try {
        //check if the resetToken is valid then only change
        //becuse if otp is verified then only it is geenereated
        if (!password) {
            return res.status(403).json({ signal: "error", msg: "Invalid Fields" });
        }
        if (!resetToken) {
            return res.status(411).json({ signal: "error", msg: "Session expired" });
        }
        if (!process.env.JWT_SECRET) {
            return res.status(403).json({ signal: "error", msg: "JWT Error" });
        }
        const decode = jwt.verify(resetToken, process.env.JWT_SECRET);
        //find the user
        const userCheck = await user.findOne({ email: decode.email });
        if (!userCheck) {
            return res.status(403).json({ signal: "error", msg: "user not found " });
        }
        userCheck.password = password;
        await userCheck.save();
        // jwt.destroy(resetToken);
        emailService.sendResetSuccessMail(userCheck.email);
        return res
            .status(200)
            .json({ signal: "Success", msg: "Password is Reset" });
    }
    catch (error) {
        return res.status(501).json({ signal: "error", msg: "Server is Error" });
    }
};
export { login, signup, name, forgetpassword, verify, resetpassword };
//# sourceMappingURL=adminControllers.js.map