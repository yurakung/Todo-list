import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import todoRoutes from './routes/todoRoutes';
import { testDB } from './database';
const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use('/api', todoRoutes);
const PORT = 5000;
app.listen(PORT, async () => {
    await testDB();
    console.log(`Server running on port ${PORT}`);
});
//# sourceMappingURL=server.js.map