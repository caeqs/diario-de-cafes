import { Request, Response } from "express";
import jwt from "jsonwebtoken";
import { AuthService } from "../services/auth.service.js";
import type { AuthPayload } from "../tipos/auth-payload.js";

const authService = new AuthService();

export class AuthController {

    async create(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;
            const user = await authService.create(email, senha);
            res.json(user);
        } catch (error) {
            res.status(400).json({
                message: error instanceof Error ? error.message : "Erro",
            });
        }
    }

    async login(req: Request, res: Response) {
        try {
            const { email, senha } = req.body;
            const resposta = await authService.login(email, senha);
            const payload = jwt.decode(resposta.token) as AuthPayload;

            res.cookie("token", resposta.token, {
                httpOnly: true,
                secure: false,
                sameSite: "lax",
            });

            res.json({
                success: true,
                token: resposta.token,
                usuario: {
                    id: payload?.id,
                    email: email,
                    nomeUsuario: email.split("@")[0],
                },
            });
        } catch (error) {
            res.status(400).json({
                message: error instanceof Error ? error.message : "Erro",
            });
        }
    }

    async logout(req: Request, res: Response) {
        res.clearCookie("token");
        res.json({
            success: true,
        });
    }
}