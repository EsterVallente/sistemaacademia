import {
  listarFrequenciasModel,
  criarFrequenciaModel,
  atualizarFrequenciaModel,
  deletarFrequenciaModel
} from "../models/frequenciaModel.js";

export const listarFrequencias = async (req, res) => {
  try {
    const dados = await listarFrequenciasModel();

    res.status(200).json(dados);

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar frequências",
      erro: error.message
    });
  }
};

export const criarFrequencia = async (req, res) => {
  try {
    const { aluno_id, data_frequencia } = req.body;

    // validação
    if (!aluno_id || !data_frequencia) {
      return res.status(400).json({
        mensagem: "aluno_id e data_frequencia são obrigatórios"
      });
    }

    await criarFrequenciaModel(req.body);

    res.status(201).json({
      mensagem: "Frequência registrada com sucesso"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao registrar frequência",
      erro: error.message
    });
  }
};

export const atualizarFrequencia = async (req, res) => {
  try {
    const { id } = req.params;

    await atualizarFrequenciaModel(id, req.body);

    res.status(200).json({
      mensagem: "Frequência atualizada"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar frequência",
      erro: error.message
    });
  }
};

export const deletarFrequencia = async (req, res) => {
  try {
    const { id } = req.params;

    await deletarFrequenciaModel(id);

    res.status(200).json({
      mensagem: "Frequência deletada"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar frequência",
      erro: error.message
    });
  }
};