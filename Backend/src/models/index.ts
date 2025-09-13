// src/models/index.ts
import { Sequelize } from "sequelize";

const sequelize = new Sequelize("todo_db", "root", "yourpassword", {
  host: "localhost",
  dialect: "mysql",
});

export default sequelize;
