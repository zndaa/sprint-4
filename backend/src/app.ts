
import cors from 'cors';
import eventRoutes from './routes/event-routes';
import express, { Request, Response, NextFunction } from 'express';
import authRoutes from "./routes/auth-routes";
const app = express();

app.use(
  cors({
    origin: process.env.CORS_ORIGIN,
  })
);
app.use(express.json());


app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString(),
    student: '2416501033' 
  });
});


app.use('/events', eventRoutes);
app.use("/auth", authRoutes);


app.use((req: Request, res: Response) => {
  res.status(404).json({ error: { message: 'Route not found' } });
});

app.use((err: any, req: Request, res: Response, next: NextFunction) => {
  console.error(err.message);
  res.status(500).json({ error: { message: 'Server error' } });
});
export default app;