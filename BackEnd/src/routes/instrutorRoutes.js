import { Router } from "express";
import * as c from "../controllers/instrutorController.js";
import { verificarToken } from "../middlewares/authMiddlewares.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Instrutores
 *   description: Gerenciamento de instrutores
 */

/**
 * @swagger
 * /instrutores:
 *   get:
 *     summary: Lista todos os instrutores
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de instrutores
 *       401:
 *         description: Não autorizado
 */
router.get("/", verificarToken, c.listarInstrutores);

/**
 * @swagger
 * /instrutores:
 *   post:
 *     summary: Criar um novo instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             nome: "Carlos Silva"
 *             telefone: "11999999999"
 *             email: "instrutor@email.com"
 *             especialidade: "Musculação"
 *     responses:
 *       201:
 *         description: Instrutor criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", verificarToken, c.criarInstrutor);

/**
 * @swagger
 * /instrutores/{id}:
 *   put:
 *     summary: Atualizar instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do instrutor
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           example:
 *             nome: "Carlos Atualizado"
 *             telefone: "11888888888"
 *             email: "novo@email.com"
 *             especialidade: "Crossfit"
 *     responses:
 *       200:
 *         description: Instrutor atualizado
 */
router.put("/:id", verificarToken, c.atualizarInstrutor);

/**
 * @swagger
 * /instrutores/{id}:
 *   delete:
 *     summary: Deletar instrutor
 *     tags: [Instrutores]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do instrutor
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Instrutor deletado
 */
router.delete("/:id", verificarToken, c.deletarInstrutor);

export default router;