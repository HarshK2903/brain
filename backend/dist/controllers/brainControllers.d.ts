import type { Request, Response } from "express";
interface RequestWithUser extends Request {
    user?: any;
}
declare const create: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const updateBrain: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getBrain: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const getBrainDetails: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const updatePublish: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>> | undefined>;
declare const deleteBrain: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getBrains: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>>>;
declare const getBrainsCards: (req: RequestWithUser, res: Response) => Promise<Response<any, Record<string, any>>>;
export { create, updateBrain, getBrain, getBrainDetails, updatePublish, deleteBrain, getBrains, getBrainsCards, };
//# sourceMappingURL=brainControllers.d.ts.map