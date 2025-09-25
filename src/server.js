import express from "express";
import dotenv from "dotenv";
import sequelize from "./config/database.js";
import itemRoutes from "./routes/itemRoutes.js";

dotenv.config();
const app = express();

app.use(express.json());

// Rotas
app.use("/itens", itemRoutes);

const port = process.env.PORT || 3000;

(async () => {
  try {
    await sequelize.authenticate();
    console.log("Conexão com MySQL OK");
    await sequelize.sync(); // Cria a tabela se não existir
    app.listen(port, () => console.log(`Servidor rodando na porta ${port}`));
  } catch (err) {
    console.error("Erro ao conectar ao banco:", err);
  }
})();
