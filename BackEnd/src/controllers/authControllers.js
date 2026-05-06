import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { jwtConfig } from "../config/jwt.js";
import { buscarUsuarioPorEmail, criarUsuarioModel } from "../models/usuarioModel.js";

export const registrar = async (req, res) => {
    const { nome, email, senha } = req.body;

    if (!nome || !email || !senha) {
        return res.status(400).json({ msg: "Campos obrigatórios" });
    }

    const existe = await buscarUsuarioPorEmail(email);
    if (existe) return res.status(400).json({ msg: "Email já existe" });

    const hash = await bcrypt.hash(senha, 10);

    await criarUsuarioModel({
        nome,
        email,
        senha: hash,
        perfil: "admin"
    });

    res.status(201).json({ msg: "Usuário criado" });
};

export const login = async (req, res) => {
    const { email, senha } = req.body;

    const usuario = await buscarUsuarioPorEmail(email);
    if (!usuario) return res.status(401).json({ msg: "Usuário não encontrado" });

    const valido = await bcrypt.compare(senha, usuario.senha);
    if (!valido) return res.status(401).json({ msg: "Senha inválida" });

    const token = jwt.sign(
        { id: usuario.id, email: usuario.email },
        jwtConfig.secret,
        { expiresIn: jwtConfig.expiresIn }
    );

    res.json({ token });
};