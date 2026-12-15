import { RequestHandler } from "express";
import { authService } from "./auth.service";

const register: RequestHandler = async (req, res, next) => {
    try {

        const result = await authService.register(req.body)

        res.status(201).json({
            success: true,
            message: "User Registered successfully!!",
            data: result.rows
        })

    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
}

const login: RequestHandler = async (req, res, next) => {
    try {

        const { email, password } = req.body;

        const { user, token } = await authService.login(email, password)

        res.status(201).json({
            success: true,
            message: "Login successful!!",
            data: {
                user, token
            }
        })
    } catch (error: any) {
        res.status(500).json({
            success: false,
            message: error?.message,
            error: error
        })
    }
}


export const authController = { register, login }