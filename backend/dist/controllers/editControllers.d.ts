import express from "express";
import type { Request, Response } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const verifyShareAccess: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
export { verifyShareAccess };
//# sourceMappingURL=editControllers.d.ts.map