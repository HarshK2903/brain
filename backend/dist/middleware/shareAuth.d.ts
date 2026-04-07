import type { Request, Response, NextFunction } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const shareAuth: (req: RequestWithUser, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default shareAuth;
//# sourceMappingURL=shareAuth.d.ts.map