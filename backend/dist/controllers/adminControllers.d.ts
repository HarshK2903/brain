import express from "express";
import type { Response, Request } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const login: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>> | undefined>;
declare const signup: (req: Request, res: Response) => Promise<express.Response<any, Record<string, any>> | undefined>;
declare const name: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const forgetpassword: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const verify: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
declare const resetpassword: (req: RequestWithUser, res: Response) => Promise<express.Response<any, Record<string, any>>>;
export { login, signup, name, forgetpassword, verify, resetpassword };
//# sourceMappingURL=adminControllers.d.ts.map