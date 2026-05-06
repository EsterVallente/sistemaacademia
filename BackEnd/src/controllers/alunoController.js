import {
  listarAlunosModel,
  criarAlunoModel,
  atualizarAlunoModel,
  deletarAlunoModel
} from "../models/alunoModel.js";

export const listarAlunos = async (req, res) => {
  try {
    const alunos = await listarAlunosModel();

    res.status(200).json(alunos);

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao listar alunos",
      erro: error.message
    });
  }
};

export const criarAluno = async (req, res) => {
  try {
    const { nome, cpf, telefone, email, data_nascimento, plano_id } = req.body;

    // 🔥 validação
    if (!nome || !cpf || !plano_id) {
      return res.status(400).json({
        mensagem: "nome, cpf e plano_id são obrigatórios"
      });
    }

    
    try {
      await criarAlunoModel({
        nome,
        cpf,
        telefone,
        email,
        data_nascimento,
        plano_id
      });
    } catch (err) {
      
      if (err.code === "ER_DUP_ENTRY") {
        return res.status(400).json({
          mensagem: "CPF já cadastrado"
        });
      }

      
      if (err.code === "ER_NO_REFERENCED_ROW_2") {
        return res.status(400).json({
          mensagem: "Plano inválido"
        });
      }

      throw err;
    }

    res.status(201).json({
      mensagem: "Aluno criado com sucesso"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao criar aluno",
      erro: error.message
    });
  }
};

export const atualizarAluno = async (req, res) => {
  try {
    const { id } = req.params;

    await atualizarAlunoModel(id, req.body);

    res.status(200).json({
      mensagem: "Aluno atualizado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao atualizar aluno",
      erro: error.message
    });
  }
};

export const deletarAluno = async (req, res) => {
  try {
    const { id } = req.params;

    await deletarAlunoModel(id);

    res.status(200).json({
      mensagem: "Aluno deletado"
    });

  } catch (error) {
    res.status(500).json({
      mensagem: "Erro ao deletar aluno",
      erro: error.message
    });
  }
};