import express from "express";
import cors from "cors";
import dotenv from "dotenv";

import authRoute from "./src/routes/authRoutes.js";
import usuarioRoute from "./src/routes/usuarioRoutes.js";
import planoRoutes from "./src/routes/planoRoutes.js";
import alunoRoutes from "./src/routes/alunoRoutes.js";
import instrutorRoutes from "./src/routes/instrutorRoutes.js";
import treinoRoutes from "./src/routes/treinoRoutes.js";
import frequenciaRoutes from "./src/routes/frequenciaRoutes.js";

import swaggerUi from "swagger-ui-express";
import { swaggerSpec } from "./src/config/swagger.js";

dotenv.config();

const app = express();

app.use(express.json());

app.use(cors({
  origin: [
    "http://localhost:5173",
    "https://sistema-de-academia.vercel.app"
  ],
  methods: ["GET", "POST", "PUT", "DELETE"],
  allowedHeaders: [
    "Content-Type",
    "Authorization",
    "ngrok-skip-browser-warning"
  ]
}));


app.get("/", (req, res) => {
  res.json({ msg: "API funcionando" });
});

app.get("/teste", (req, res) => {
  res.json({ ok: true });
});


app.use("/auth", authRoute);
app.use("/usuarios", usuarioRoute);
app.use("/planos", planoRoutes);
app.use("/alunos", alunoRoutes);
app.use("/instrutores", instrutorRoutes);
app.use("/treinos", treinoRoutes);
app.use("/frequencias", frequenciaRoutes);


app.use("/config", swaggerUi.serve, swaggerUi.setup(swaggerSpec));

export default app;