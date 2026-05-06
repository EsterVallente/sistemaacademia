import { Router } from "express";
import * as c from "../controllers/treinoController.js";
import { verificarToken } from "../middlewares/authMiddlewares.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Treinos
 *   description: Gerenciamento de treinos
 */

/**
 * @swagger
 * /treinos:
 *   get:
 *     summary: Lista todos os treinos
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de treinos
 *       401:
 *         description: Não autorizado
 */
router.get("/", verificarToken, c.listarTreinos);

/**
 * @swagger
 * /treinos:
 *   post:
 *     summary: Criar um novo treino
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             aluno_id: 1
 *             instrutor_id: 1
 *             nome_treino: "Treino A"
 *             descricao: "Treino de peito e tríceps"
 *             data_inicio: "2025-01-01"
 *             data_fim: "2025-02-01"
 *     responses:
 *       201:
 *         description: Treino criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", verificarToken, c.criarTreino);

/**
 * @swagger
 * /treinos/{id}:
 *   put:
 *     summary: Atualizar treino
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do treino
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           example:
 *             nome_treino: "Treino B"
 *             descricao: "Treino de costas e bíceps"
 *             data_inicio: "2025-01-10"
 *             data_fim: "2025-02-10"
 *     responses:
 *       200:
 *         description: Treino atualizado
 */
router.put("/:id", verificarToken, c.atualizarTreino);

/**
 * @swagger
 * /treinos/{id}:
 *   delete:
 *     summary: Deletar treino
 *     tags: [Treinos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do treino
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Treino deletado
 */
router.delete("/:id", verificarToken, c.deletarTreino);

export default router;
