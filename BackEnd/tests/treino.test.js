import request from "supertest";
import app from "../app.js";

describe("Treinos", () => {

  test("criar treino", async () => {
    await request(app).post("/auth/registrar").send({
      nome: "Admin4",
      email: "admin4@email.com",
      senha: "123456"
    });

    const login = await request(app).post("/auth/login").send({
      email: "admin4@email.com",
      senha: "123456"
    });

    await request(app)
      .post("/planos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Plano B",
        descricao: "Teste",
        valor: 100,
        duracao_meses: 1
      });

    await request(app)
      .post("/alunos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Aluno T",
        cpf: "22222222222",
        plano_id: 1
      });

    await request(app)
      .post("/instrutores")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Instrutor T"
      });

    const res = await request(app)
      .post("/treinos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        aluno_id: 3,
        instrutor_id: 1,
        nome_treino: "Treino A"
      });

    expect(res.statusCode).toBe(201);
  });

});