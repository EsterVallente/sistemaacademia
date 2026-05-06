import {
  listarTreinosModel,
  criarTreinoModel,
  atualizarTreinoModel,
  deletarTreinoModel
} from "../models/treinoModel.js";

export const listarTreinos = async (req, res) => {
  try {
    const dados = await listarTreinosModel();
    res.status(200).json(dados);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar treinos",
      erro: error.message
    });
  }
};

export const criarTreino = async (req, res) => {
  try {
    const { aluno_id, instrutor_id, nome_treino } = req.body;

    // validação básica
    if (!aluno_id || !instrutor_id || !nome_treino) {
      return res.status(400).json({
        mensagem: "aluno_id, instrutor_id e nome_treino são obrigatórios"
      });
    }

    await criarTreinoModel(req.body);

    res.status(201).json({
      mensagem: "Treino criado com sucesso"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar treino",
      erro: error.message
    });
  }
};

export const atualizarTreino = async (req, res) => {
  try {
    const { id } = req.params;

    await atualizarTreinoModel(id, req.body);

    res.status(200).json({
      mensagem: "Treino atualizado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar treino",
      erro: error.message
    });
  }
};

export const deletarTreino = async (req, res) => {
  try {
    const { id } = req.params;

    await deletarTreinoModel(id);

    res.status(200).json({
      mensagem: "Treino deletado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar treino",
      erro: error.message
    });
  }
};
