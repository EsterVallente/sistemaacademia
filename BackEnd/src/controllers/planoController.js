import conexao from "../config/db.js";

export const listarPlanos = async (req, res) => {
    const [rows] = await conexao.query("SELECT * FROM planos");
    res.json(rows);
};

export const criarPlano = async (req, res) => {
    const { nome, descricao, valor, duracao_meses } = req.body;

    if (!nome || !valor || !duracao_meses) {
        return res.status(400).json({
            msg: "nome, valor e duracao_meses são obrigatórios"
        });
    }

    await conexao.query(
        `INSERT INTO planos 
        (nome, descricao, valor, duracao_meses) 
        VALUES (?, ?, ?, ?)`,
        [nome, descricao, valor, duracao_meses]
    );

    res.status(201).json({ msg: "Plano criado" });
};

export const atualizarPlano = async (req, res) => {
    const { id } = req.params;
    const { nome, descricao, valor, duracao_meses } = req.body;

    await conexao.query(
        `UPDATE planos 
        SET nome=?, descricao=?, valor=?, duracao_meses=? 
        WHERE id=?`,
        [nome, descricao, valor, duracao_meses, id]
    );

    res.json({ msg: "Atualizado" });
};

export const deletarPlano = async (req, res) => {
    const { id } = req.params;

    await conexao.query("DELETE FROM planos WHERE id=?", [id]);

    res.json({ msg: "Deletado" });
};