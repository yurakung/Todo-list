// src/database.ts
import { Sequelize } from 'sequelize';

const sequelize = new Sequelize('todo_db', 'root', '@Rty017371651', {
  host: 'localhost',
  dialect: 'mysql',
  port: 3306,
});

sequelize.authenticate()
  .then(() => console.log('Database connected!'))
  .catch(err => console.log('DB connection error:', err));

export default sequelize;
