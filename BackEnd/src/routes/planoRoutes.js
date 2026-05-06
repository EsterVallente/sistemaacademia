import { Router } from "express";
import {
  listarPlanos,
  criarPlano,
  atualizarPlano,
  deletarPlano
} from "../controllers/planoController.js";

import { verificarToken } from "../middlewares/authMiddlewares.js";

const router = Router();

/**
 * @swagger
 * tags:
 *   name: Planos
 *   description: Gerenciamento de planos
 */

/**
 * @swagger
 * /planos:
 *   get:
 *     summary: Lista todos os planos
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     responses:
 *       200:
 *         description: Lista de planos
 *       401:
 *         description: Não autorizado
 */
router.get("/", verificarToken, listarPlanos);

/**
 * @swagger
 * /planos:
 *   post:
 *     summary: Criar um novo plano
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           example:
 *             nome: "Plano Mensal"
 *             valor: 120.00
 *             duracao_meses: 1
 *     responses:
 *       201:
 *         description: Plano criado com sucesso
 *       400:
 *         description: Dados inválidos
 */
router.post("/", verificarToken, criarPlano);

/**
 * @swagger
 * /planos/{id}:
 *   put:
 *     summary: Atualizar plano
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do plano
 *         schema:
 *           type: integer
 *     requestBody:
 *       content:
 *         application/json:
 *           example:
 *             nome: "Plano Atualizado"
 *             valor: 150.00
 *             duracao_meses: 3
 *     responses:
 *       200:
 *         description: Plano atualizado
 */
router.put("/:id", verificarToken, atualizarPlano);

/**
 * @swagger
 * /planos/{id}:
 *   delete:
 *     summary: Deletar plano
 *     tags: [Planos]
 *     security:
 *       - bearerAuth: []
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         description: ID do plano
 *         schema:
 *           type: integer
 *     responses:
 *       200:
 *         description: Plano deletado
 */
router.delete("/:id", verificarToken, deletarPlano);

export default router;