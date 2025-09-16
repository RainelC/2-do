import express from 'express';
import db from './config/database';
import toDoList from './routes/to-do';

const host = process.env.HOST ?? 'localhost';
const port = process.env.PORT ? Number(process.env.PORT) : 3000;

const app = express();
app.use(express.json());

app.use('/api/to-do_list', toDoList);

app.get('/', (req, res) => {
  res.send({ message: 'Bienvenido' });
});                           

app.listen(port, host, () => {
  console.log(`[ ready ] http://${host}:${port}`);
});

db