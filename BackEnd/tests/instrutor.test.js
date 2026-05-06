import request from "supertest";
import app from "../app.js";

describe("Instrutores", () => {

  test("criar instrutor", async () => {
    await request(app).post("/auth/registrar").send({
      nome: "Admin3",
      email: "admin3@email.com",
      senha: "123456"
    });

    const login = await request(app).post("/auth/login").send({
      email: "admin3@email.com",
      senha: "123456"
    });

    const res = await request(app)
      .post("/instrutores")
      .set("Authorization", `Bearer ${login.body.token}`)
      .send({
        nome: "Instrutor Teste"
      });

    expect(res.statusCode).toBe(201);
  });

});