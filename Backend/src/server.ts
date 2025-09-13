import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import todoRoutes from './routes/todoRoutes';
import sequelize from './database'; 
import Todo from './models/todoModel'; 
const app = express();
app.use(cors());
app.use(bodyParser.json());

app.use('/api/todos', todoRoutes);

const PORT = 5000;


sequelize.sync({ alter: true }) 
  .then(() => {
    console.log('Database synced successfully!');
    app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
  })
  .catch((err) => {
    console.error('Error syncing database:', err);
  });
