import { Types } from "mongoose";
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
    isPublished: boolean;
    createdOn: Date;
}
export declare const brain: import("mongoose").Model<Brain, {}, {}, {}, import("mongoose").Document<unknown, {}, Brain, {}, import("mongoose").DefaultSchemaOptions> & Brain & {
    _id: Types.ObjectId;
} & {
    __v: number;
} & {
    id: string;
}, any, Brain>;
export default brain;
//# sourceMappingURL=brain.d.ts.map