import mongoose from "mongoose";
import dotenv from "dotenv";
//loading enviroment variable from env files
dotenv.config();
async function connectDB() {
    try {
        const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`);
        console.log("Connection Done");
    }
    catch (error) {
        console.log("error conntecting with db", error);
        throw new Error("cannot connect");
    }
}
export default connectDB;
//# sourceMappingURL=db.js.map