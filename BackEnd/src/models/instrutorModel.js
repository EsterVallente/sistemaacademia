import conexao from "../config/db.js";

export const listarInstrutoresModel = async () => {
  const [rows] = await conexao.query(
    "SELECT id, nome, especialidade, telefone, email FROM instrutores"
  );
  return rows;
};

export const criarInstrutorModel = async (dados) => {
  const { nome, especialidade, telefone, email } = dados;

  await conexao.query(
    "INSERT INTO instrutores (nome, especialidade, telefone, email) VALUES (?, ?, ?, ?)",
    [nome, especialidade, telefone, email]
  );
};

export const atualizarInstrutorModel = async (id, dados) => {
  const { nome, especialidade, telefone, email } = dados;

  await conexao.query(
    "UPDATE instrutores SET nome=?, especialidade=?, telefone=?, email=? WHERE id=?",
    [nome, especialidade, telefone, email, id]
  );
};

export const deletarInstrutorModel = async (id) => {
  await conexao.query(
    "DELETE FROM instrutores WHERE id=?",
    [id]
  );
};