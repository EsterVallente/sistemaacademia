import request from "supertest";
import app from "../app.js";

describe("Frequências", () => {

  test("registrar frequência", async () => {
    await request(app).post("/auth/registrar").send({
      nome: "Admin5",
      email: "admin5@email.com",
      senha: "123456"
    });

    const login = await request(app).post("/auth/login").send({
      email: "admin5@email.com",
      senha: "123456"
    });

    await request(app)
      .post("/planos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Plano C",
        descricao: "Teste",
        valor: 100,
        duracao_meses: 1
      });

    await request(app)
      .post("/alunos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Aluno F",
        cpf: "33333333333",
        plano_id: 1
      });

    const res = await request(app)
      .post("/frequencias")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        aluno_id: 3,
        data_frequencia: "2025-06-01"
      });

    expect(res.statusCode).toBe(201);
  });

});