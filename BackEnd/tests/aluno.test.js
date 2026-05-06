import request from "supertest";
import app from "../app.js";

describe("Alunos", () => {

  test("criar aluno", async () => {

    
    await request(app).post("/auth/registrar").send({
      nome: "Admin",
      email: "admin@email.com",
      senha: "123456"
    });

    
    const login = await request(app).post("/auth/login").send({
      email: "admin@email.com",
      senha: "123456"
    });

    const token = login.body.token;

    
    const planoRes = await request(app)
      .post("/planos")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Plano Teste",
        valor: 100,
        duracao_meses: 1
      });

    
    const plano_id = planoRes.body.id || 1;

    // 🔥 cria aluno
    const res = await request(app)
      .post("/alunos")
      .set("Authorization", `Bearer ${token}`)
      .send({
        nome: "Aluno Teste",
        cpf: Date.now().toString(), 
        telefone: "11999999999",
        email: "aluno@email.com",
        plano_id
      });

    expect(res.statusCode).toBe(201);
  });

});