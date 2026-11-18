import 'dotenv/config';
import app from './app';
import { connectDatabase } from './config/database';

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