import { NextFunction, RequestHandler, Request, Response } from "express";
import { jwtHelpers } from "../utils/jwtPayload";
import { JwtPayload } from "jsonwebtoken";

const verifyToken: RequestHandler = async (req, res, next) => {
    const authHeader = req.headers.authorization;

    if (!authHeader) {
        throw new Error("Access denied!, Token Not Found")
    }

    try {
        const decoded = jwtHelpers.verifyToken(authHeader);

        console.log(decoded)

        req.user = decoded as JwtPayload;

        next();

    } catch {
        throw new Error("Invalid or Expired Token!!")
    }
};

const authorizedRoles = (...roles: string[]) => {
    return (req: Request, res: Response, next: NextFunction) => {
        if (!req.user || !roles.includes(req.user.role)) {
            const error = new Error("Forbidden: you don't have access!!");
            error.statusCode = 403;
            throw error;
        }
        next();
    }
}

export const authMiddleware = {
    verifyToken,
    authorizedRoles,
}