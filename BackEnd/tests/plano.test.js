import request from "supertest";
import app from "../app.js";

describe("Planos", () => {

  test("criar plano", async () => {
    await request(app).post("/auth/registrar").send({
      nome: "Admin",
      email: "admin@email.com",
      senha: "123456"
    });

    const login = await request(app).post("/auth/login").send({
      email: "admin@email.com",
      senha: "123456"
    });

    const res = await request(app)
      .post("/planos")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Plano Teste",
        descricao: "Teste",
        valor: 100,
        duracao_meses: 1
      });

    expect(res.statusCode).toBe(201);
  });

});