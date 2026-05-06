import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.js";

export const verificarToken = (req, res, next) => {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) return res.status(401).json({ msg: "Sem token" });

    try {
        const decoded = jwt.verify(token, jwtConfig.secret);
        req.usuario = decoded;
        next();
    } catch {
        res.status(401).json({ msg: "Token inválido" });
    }
};