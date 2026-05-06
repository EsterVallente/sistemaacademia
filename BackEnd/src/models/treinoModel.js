import conexao from "../config/db.js";

export const listarTreinosModel = async () => {
  const [rows] = await conexao.query(`
    SELECT 
      t.id,
      a.nome AS aluno,
      i.nome AS instrutor,
      t.nome_treino,
      t.descricao,
      t.data_inicio,
      t.data_fim
    FROM treinos t
    INNER JOIN alunos a ON t.aluno_id = a.id
    INNER JOIN instrutores i ON t.instrutor_id = i.id
  `);
  return rows;
};

export const criarTreinoModel = async (dados) => {
  const {
    aluno_id,
    instrutor_id,
    nome_treino,
    descricao,
    data_inicio,
    data_fim
  } = dados;

  await conexao.query(
    `INSERT INTO treinos 
    (aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim]
  );
};

export const atualizarTreinoModel = async (id, dados) => {
  const {
    aluno_id,
    instrutor_id,
    nome_treino,
    descricao,
    data_inicio,
    data_fim
  } = dados;

  await conexao.query(
    `UPDATE treinos 
     SET aluno_id=?, instrutor_id=?, nome_treino=?, descricao=?, data_inicio=?, data_fim=? 
     WHERE id=?`,
    [aluno_id, instrutor_id, nome_treino, descricao, data_inicio, data_fim, id]
  );
};

export const deletarTreinoModel = async (id) => {
  await conexao.query(
    "DELETE FROM treinos WHERE id=?",
    [id]
  );
};