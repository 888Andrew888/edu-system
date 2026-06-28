import express from 'express';
import cors from 'cors';
import teachersRouter from './routes/teachers';
import studentsRouter from './routes/students';
import coursesRouter from './routes/courses';
import { initDb } from './database';

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

app.use('/api/teachers', teachersRouter);
app.use('/api/students', studentsRouter);
app.use('/api/courses', coursesRouter);

app.get('/api/health', (req, res) => {
  res.json({ status: 'OK', message: 'Server is running' });
});

const startServer = async () => {
  await initDb();
  app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
  });
};

startServer();