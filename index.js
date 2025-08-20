import express from 'express';
import dotenv from 'dotenv';
import pkg from 'pg';

dotenv.config();
const { Pool } = pkg;

const app = express();
const port = process.env.PORT || 3000;

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: { rejectUnauthorized: false },
});

app.use(express.json());

app.get('/', (req, res) => {
  res.send('Ovo Fortune API rodando 🚀');
});

app.listen(port, () => {
  console.log(`Servidor rodando na porta ${port}`);
});
