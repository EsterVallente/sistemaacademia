import conexao from "../config/db.js";

export const listarUsuariosModel = async () => {
    const [rows] = await conexao.query("SELECT id, nome, email, perfil FROM usuarios");
    return rows;
};

export const buscarUsuarioPorEmail = async (email) => {
    const [rows] = await conexao.query("SELECT * FROM usuarios WHERE email = ?", [email]);
    return rows[0];
};

export const criarUsuarioModel = async (dados) => {
    const { nome, email, senha, perfil } = dados;

    await conexao.query(
        "INSERT INTO usuarios (nome, email, senha, perfil) VALUES (?, ?, ?, ?)",
        [nome, email, senha, perfil]
    );
};