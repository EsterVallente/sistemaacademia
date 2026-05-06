import conexao from "../config/db.js";

export const listarUsuarios = async (req, res) => {
    const [rows] = await conexao.query("SELECT id, nome, email FROM usuarios");
    res.json(rows);
};

export const criarUsuario = async (req, res) => {
    const { nome, email, senha } = req.body;

    await conexao.query(
        "INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)",
        [nome, email, senha]
    );

    res.json({ msg: "Criado" });
};

export const atualizarUsuario = async (req, res) => {
    const { id } = req.params;
    const { nome, email } = req.body;

    await conexao.query(
        "UPDATE usuarios SET nome=?, email=? WHERE id=?",
        [nome, email, id]
    );

    res.json({ msg: "Atualizado" });
};

export const deletarUsuario = async (req, res) => {
    const { id } = req.params;

    await conexao.query("DELETE FROM usuarios WHERE id=?", [id]);

    res.json({ msg: "Deletado" });
};