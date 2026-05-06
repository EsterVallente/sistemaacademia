import conexao from "../config/db.js";

export const listarAlunosModel = async () => {
  const [rows] = await conexao.query(`
    SELECT 
      a.id,
      a.nome,
      a.cpf,
      a.telefone,
      a.email,
      a.data_nascimento,
      p.nome AS plano
    FROM alunos a
    LEFT JOIN planos p ON a.plano_id = p.id
  `);
  return rows;
};

export const criarAlunoModel = async (dados) => {
  const { nome, cpf, telefone, email, data_nascimento, plano_id } = dados;

  await conexao.query(
    `INSERT INTO alunos 
    (nome, cpf, telefone, email, data_nascimento, plano_id)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [nome, cpf, telefone, email, data_nascimento, plano_id]
  );
};

export const atualizarAlunoModel = async (id, dados) => {
  const { nome, telefone, email, plano_id } = dados;

  await conexao.query(
    `UPDATE alunos 
     SET nome=?, telefone=?, email=?, plano_id=? 
     WHERE id=?`,
    [nome, telefone, email, plano_id, id]
  );
};

export const deletarAlunoModel = async (id) => {
  await conexao.query(
    "DELETE FROM alunos WHERE id=?",
    [id]
  );
};