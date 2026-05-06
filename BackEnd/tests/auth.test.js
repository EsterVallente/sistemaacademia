import request from "supertest";
import app from "../app.js";

describe("Auth", () => {

  test("registrar usuário", async () => {

    const email = `teste${Date.now()}@email.com`;

    const res = await request(app).post("/auth/registrar").send({
      nome: "Teste1",
      email,
      senha: "123456"
    });

    expect(res.statusCode).toBe(201);
  });

  test("login válido", async () => {

    const email = `teste${Date.now()}@email.com`;

    
    await request(app).post("/auth/registrar").send({
      nome: "Teste2",
      email,
      senha: "123456"
    });

    
    const res = await request(app).post("/auth/login").send({
      email,
      senha: "123456"
    });

    expect(res.statusCode).toBe(200);
    expect(res.body.token).toBeDefined();
  });

});