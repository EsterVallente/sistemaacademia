import conexao from "../config/db.js";


export const listarFrequenciasModel = async () => {
  const [rows] = await conexao.query(`
    SELECT 
      f.id,
      a.nome AS aluno,
      f.data_frequencia,
      f.presente,
      f.observacao
    FROM frequencias f
    INNER JOIN alunos a ON f.aluno_id = a.id
  `);

  return rows;
};


export const criarFrequenciaModel = async (dados) => {
  const { aluno_id, data_frequencia, presente, observacao } = dados;

  await conexao.query(
    `INSERT INTO frequencias 
    (aluno_id, data_frequencia, presente, observacao)
    VALUES (?, ?, ?, ?)`,
    [aluno_id, data_frequencia, presente, observacao]
  );
};


export const atualizarFrequenciaModel = async (id, dados) => {
  const campos = [];
  const valores = [];

  if (dados.aluno_id !== undefined) {
    campos.push("aluno_id = ?");
    valores.push(dados.aluno_id);
  }

  if (dados.data_frequencia !== undefined) {
    campos.push("data_frequencia = ?");
    valores.push(dados.data_frequencia);
  }

  if (dados.presente !== undefined) {
    campos.push("presente = ?");
    valores.push(dados.presente);
  }

  if (dados.observacao !== undefined) {
    campos.push("observacao = ?");
    valores.push(dados.observacao);
  }


  if (campos.length === 0) {
    throw new Error("Nenhum campo enviado para atualização");
  }

  valores.push(id);

  const sql = `
    UPDATE frequencias
    SET ${campos.join(", ")}
    WHERE id = ?
  `;

  const [result] = await conexao.query(sql, valores);


  if (result.affectedRows === 0) {
    throw new Error("Frequência não encontrada");
  }
};


export const deletarFrequenciaModel = async (id) => {
  const [result] = await conexao.query(
    "DELETE FROM frequencias WHERE id = ?",
    [id]
  );

  if (result.affectedRows === 0) {
    throw new Error("Frequência não encontrada");
  }
};