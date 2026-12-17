import jwt from "jsonwebtoken";
import { Request, Response,NextFunction } from "express";
import type { AuthPayload } from "../tipos/auth-payload.js";


export function authMiddleware(req:Request, res:Response, next: NextFunction)
{
    const authHeader = req.headers.authorization;
    const token = req.cookies?.token || (authHeader?.startsWith("Bearer ") ? authHeader.split(" ")[1] : authHeader);
    if(!token)
    {
        return res.status(400).json({
            message: "Não autenticado",
        });
    }

    try{
        const payload =jwt.verify(token,process.env.JWT_SECRET!) as AuthPayload
        
        res.locals.user = payload;

        next();
    }
    catch{
        return res.status(401).json({
            message: "Token inválido",
        });
    }
}