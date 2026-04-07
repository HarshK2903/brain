import mongoose, { Types } from "mongoose";
export interface Card {
    brainId: Types.ObjectId;
    title: string;
    type: "document" | "image" | "link";
    content: any;
    createdOn: Date;
}
export declare const CardModel: mongoose.Model<Card, {}, {}, {}, mongoose.Document<unknown, {}, Card, {}, mongoose.DefaultSchemaOptions> & Card & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Card>;
//# sourceMappingURL=card.d.ts.map