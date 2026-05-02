import "dotenv/config";
import express from 'express';
import { MongoConnection } from './config/mongo.js';
import mongoose from 'mongoose';
import { router } from './router.js';

const app = express();
const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    // 1️⃣ Conecta ao banco PRIMEIRO
    await MongoConnection.getInstance().connect();

    // 2️⃣ Configura middlewares e rotas
    app.use(express.json());
    // app.use('/api', routes);

    app.use(express.urlencoded({extended: true}));

    app.use(router)

    // 3️⃣ Só então inicia o servidor
    app.listen(PORT, () => {
      console.log(`🚀 Servidor rodando na porta ${PORT}`);
    });
  } catch (error) {
    console.error('❌ Falha ao iniciar a aplicação:', error);
    process.exit(1);
  }
}

startServer();

// 🛑 Desligamento graceful (recomendado)
process.on('SIGINT', async () => {
  await mongoose.connection.close();
  console.log('🔌 Conexão com MongoDB encerrada');
  process.exit(0);
});