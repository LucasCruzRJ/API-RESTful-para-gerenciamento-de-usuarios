import express from "express";
import User from "./src/models/User.js";
import Sequelize from "sequelize";
import config from "./src/config/database.js";
import userRoutes from "./routes.js";

const app = express();
app.use(express.json());

const sequelize = new Sequelize(config);
User.init(sequelize);

sequelize
  .authenticate()
  .then(() => {
    console.log("Banco d dados conectado");
    app.listen(3000, () => {
      console.log(`Servidor rodando em http://localhost:3000`);
    });
  })
  .catch((err) => {
    console.log(err);
  });

app.use("/usuarios", userRoutes);
