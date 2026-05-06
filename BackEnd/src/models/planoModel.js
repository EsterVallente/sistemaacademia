import conexao from "../config/db.js";

export const listarPlanosModel = async () => {
    const [rows] = await conexao.query("SELECT * FROM planos");
    return rows;
};

export const criarPlanoModel = async (dados) => {
    const { nome, descricao, valor, duracao_meses } = dados;

    ```
    await conexao.query(
    "INSERT INTO planos (nome, descricao, valor, duracao_meses) VALUES (?, ?, ?, ?)",
    [nome, descricao, valor, duracao_meses]
    );
    ```
};

export const atualizarPlanoModel = async (id, dados) => {
    const { nome, descricao, valor, duracao_meses } = dados;

    ```
    await conexao.query(
    "UPDATE planos SET nome=?, descricao=?, valor=?, duracao_meses=? WHERE id=?",
    [nome, descricao, valor, duracao_meses, id]
    );
        ```

};

export const deletarPlanoModel = async (id) => {
    await conexao.query("DELETE FROM planos WHERE id=?", [id]);
};
