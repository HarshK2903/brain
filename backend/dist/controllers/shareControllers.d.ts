import express from "express";
import type { Request, Response } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const enableShareBrain: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const toggleEdit: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const disableShareBrain: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const getSharedBrain: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
export { enableShareBrain, toggleEdit, disableShareBrain, getSharedBrain };
//# sourceMappingURL=shareControllers.d.ts.map