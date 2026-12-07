import express, { type Request, type Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import baitenRoutes from './routes/baitenRoutes';
import { initBaitenTables } from './config/db';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '20mb' }));
app.use(express.urlencoded({ extended: true, limit: '20mb' }));

app.get('/', (_req: Request, res: Response) => {
  res.json({ status: 'ok', servico: 'Seinenkai Baiten API' });
});

app.use('/api/baiten', baitenRoutes);

app.listen(PORT, () => {
  console.log(`Servidor Seinenkai Baiten rodando na porta ${PORT}`);
  initBaitenTables().catch(() => {});
});
