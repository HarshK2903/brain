import mongoose from "mongoose";
import { Document } from "mongoose";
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
export declare const user: mongoose.Model<IUserData, {}, {}, {
    id: string;
}, mongoose.Document<unknown, {}, IUserData, {
    id: string;
}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, mongoose.Schema<IUserData, mongoose.Model<IUserData, any, any, any, (mongoose.Document<unknown, any, IUserData, any, mongoose.DefaultSchemaOptions> & IUserData & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
} & {
    id: string;
}) | (mongoose.Document<unknown, any, IUserData, any, mongoose.DefaultSchemaOptions> & IUserData & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}), any, IUserData>, {}, {}, {}, {}, mongoose.DefaultSchemaOptions, IUserData, mongoose.Document<unknown, {}, IUserData, {
    id: string;
}, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
    _id: mongoose.Types.ObjectId;
}> & {
    __v: number;
}, "id"> & {
    id: string;
}, {
    _id?: mongoose.SchemaDefinitionProperty<mongoose.Types.ObjectId, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    name?: mongoose.SchemaDefinitionProperty<string, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    email?: mongoose.SchemaDefinitionProperty<string, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    password?: mongoose.SchemaDefinitionProperty<string, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    resetPasswordOTP?: mongoose.SchemaDefinitionProperty<string | undefined, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    otpExpiry?: mongoose.SchemaDefinitionProperty<Date | undefined, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    tokenVersion?: mongoose.SchemaDefinitionProperty<number, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    createdOn?: mongoose.SchemaDefinitionProperty<Date, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    comparePassword?: mongoose.SchemaDefinitionProperty<(pass: string) => Promise<boolean>, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
    comapreOTP?: mongoose.SchemaDefinitionProperty<(pass: string) => Promise<boolean>, IUserData, mongoose.Document<unknown, {}, IUserData, {
        id: string;
    }, mongoose.ResolveSchemaOptions<mongoose.DefaultSchemaOptions>> & Omit<IUserData & Required<{
        _id: mongoose.Types.ObjectId;
    }> & {
        __v: number;
    }, "id"> & {
        id: string;
    }>;
}, IUserData>, IUserData>;
export default user;
//# sourceMappingURL=user.d.ts.map