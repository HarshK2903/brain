import mongoose from "mongoose";
import type { IUserData } from "./user.ts";
interface IPostData {
    name: string;
    data: string;
    user: IUserData["_id"];
}
export declare const posts: mongoose.Model<IPostData, {}, {}, {}, mongoose.Document<unknown, {}, IPostData, {}, mongoose.DefaultSchemaOptions> & IPostData & {
    _id: mongoose.Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, IPostData>;
export default posts;
//# sourceMappingURL=data.d.ts.map