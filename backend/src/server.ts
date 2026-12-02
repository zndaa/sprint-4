import 'dotenv/config';
import app from './app';
import { connectDatabase } from './config/database';

if (!process.env.JWT_SECRET) {
  console.error("HATA: JWT_SECRET ortam değişkeni tanımlı değil!");
  process.exit(1);
}

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDatabase();
    app.listen(PORT, () => {
      console.log(`API: http://localhost:${PORT}`);
    });
  } catch (err: any) {
    console.error(`Bağlanılamadı: ${err.message}`);
    process.exit(1);
  }
}

startServer();