import {
  listarInstrutoresModel,
  criarInstrutorModel,
  atualizarInstrutorModel,
  deletarInstrutorModel
} from "../models/instrutorModel.js";

export const listarInstrutores = async (req, res) => {
  try {
    const dados = await listarInstrutoresModel();
    res.status(200).json(dados);
  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar instrutores",
      erro: error.message
    });
  }
};

export const criarInstrutor = async (req, res) => {
  try {
    const { nome, especialidade, telefone, email } = req.body;

    if (!nome) {
      return res.status(400).json({
        mensagem: "Nome é obrigatório"
      });
    }

    await criarInstrutorModel({
      nome,
      especialidade,
      telefone,
      email
    });

    res.status(201).json({
      mensagem: "Instrutor criado com sucesso"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar instrutor",
      erro: error.message
    });
  }
};

export const atualizarInstrutor = async (req, res) => {
  try {
    const { id } = req.params;

    await atualizarInstrutorModel(id, req.body);

    res.status(200).json({
      mensagem: "Instrutor atualizado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar instrutor",
      erro: error.message
    });
  }
};

export const deletarInstrutor = async (req, res) => {
  try {
    const { id } = req.params;

    await deletarInstrutorModel(id);

    res.status(200).json({
      mensagem: "Instrutor deletado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar instrutor",
      erro: error.message
    });
  }
};