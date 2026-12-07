import { Router, type Request, type Response, type NextFunction } from 'express';
import * as produtoController from '../controllers/produtoController';
import * as vendaController from '../controllers/vendaController';
import { initBaitenTables } from '../config/db';

const router = Router();

// Middleware para garantir que as tabelas existem na primeira requisição
router.use(async (_req: Request, _res: Response, next: NextFunction) => {
  try {
    await initBaitenTables();
  } catch {
    // Continua mesmo se der erro no check (logs no console)
  }
  next();
});

// Health check do Baiten
router.get('/health', (_req: Request, res: Response) => {
  res.json({
    status: 'ok',
    sistema: 'Seinenkai Baiten API',
    timestamp: new Date().toISOString(),
  });
});

// Rotas de Produtos
router.get('/produtos', produtoController.listProdutos);
router.get('/produtos/codigo/:codigo', produtoController.getProdutoByCodigo);
router.get('/produtos/:id', produtoController.getProdutoById);
router.post('/produtos', produtoController.createProduto);
router.put('/produtos/:id', produtoController.updateProduto);
router.delete('/produtos/:id', produtoController.deleteProduto);

// Rotas de Vendas
router.get('/vendas', vendaController.listVendas);
router.get('/vendas/:id', vendaController.getVendaById);
router.post('/vendas', vendaController.createVenda);

export default router;
