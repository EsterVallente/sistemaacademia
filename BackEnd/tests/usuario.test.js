import request from "supertest";
import app from "../app.js";

describe("Usuários", () => {

  test("listar usuários", async () => {
    await request(app).post("/auth/registrar").send({
      nome: "User1",
      email: "user1@email.com",
      senha: "123456"
    });

    const login = await request(app).post("/auth/login").send({
      email: "user1@email.com",
      senha: "123456"
    });

    const res = await request(app)
      .get("/usuarios")
      .set("Authorization", `Bearer ${login.body.token}`);

    expect(res.statusCode).toBe(200);
  });

});