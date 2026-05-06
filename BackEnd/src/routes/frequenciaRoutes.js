import { Router } from "express";
import * as c from "../controllers/frequenciaController.js";
import { verificarToken } from "../middlewares/authMiddlewares.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Frequências
 *   description: Controle de presença dos alunos
 */

/**
 * @swagger
 * /frequencias:
 *   get:
 *     summary: Lista todas as frequências
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de frequências
 *       401:
 *         description: Não autorizado
 */
router.get("/", verificarToken, c.listarFrequencias);

/**
 * @swagger
 * /frequencias:
 *   post:
 *     summary: Registrar frequência de um aluno
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             aluno_id: 1
 *             data_frequencia: "2025-01-01"
 *             presente: true
 *             observacao: "Treino completo"
 *     responses:
 *       201:
 *         description: Frequência registrada com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", verificarToken, c.criarFrequencia);

/**
 * @swagger
 * /frequencias/{id}:
 *   put:
 *     summary: Atualizar frequência
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da frequência
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           example:
 *             presente: false
 *             observacao: "Faltou"
 *     responses:
 *       200:
 *         description: Frequência atualizada
 */
router.put("/:id", verificarToken, c.atualizarFrequencia);

/**
 * @swagger
 * /frequencias/{id}:
 *   delete:
 *     summary: Deletar frequência
 *     tags: [Frequências]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID da frequência
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Frequência deletada
 */
router.delete("/:id", verificarToken, c.deletarFrequencia);

export default router;
