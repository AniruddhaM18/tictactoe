import { Request, Response, NextFunction } from "express";
import jwt, { JwtPayload } from "jsonwebtoken";
import { JWT_SECRET } from "../config.js";


declare global{
    namespace Express{
        interface Request{
            userId? : string
        }
    }
}

export async function authenticateUser(req: Request, res:Response, next: NextFunction){
    let token = req.cookies["jwt"]
    if(!token && req.headers.authorization){
        const authHeader = req.headers.authorization;
        if(authHeader.startsWith("Bearer ")){
            token = authHeader.substring(7);
        }
    }

    if(!token) {
        return res.status(401).json({
            message: "User not logged in"
        })
    }
    try{
        const verified = jwt.verify(token, JWT_SECRET!) as JwtPayload;

        if(!verified.id) {
            return res.status(400).json({
                message: "User not registered, invalid token"
            })
        }
        req.userId = verified.id;
        next();
    }catch(err){
        console.log(err);
        res.status(401).json({
            message: "Invalid token"
        })
    }
}