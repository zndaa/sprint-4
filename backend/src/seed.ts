import 'dotenv/config';
import mongoose from 'mongoose';
import { connectDatabase } from './config/database';
import { Event } from './models/event-model';
import { seedEvents } from './data/seed-events';

async function runSeed() {
  await connectDatabase();
  await Event.deleteMany({});
  const created = await Event.insertMany(seedEvents);
  console.log(`${created.length} etkinlik eklendi`);
  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed hatası:', err);
  process.exit(1);
});