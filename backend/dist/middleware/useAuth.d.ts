import type { Request, Response, NextFunction } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const useAuth: (req: RequestWithUser, res: Response, next: NextFunction) => Promise<Response<any, Record<string, any>> | undefined>;
export default useAuth;
//# sourceMappingURL=useAuth.d.ts.map