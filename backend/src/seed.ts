import 'dotenv/config';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import { connectDatabase } from './config/database';
import { Event } from './models/event-model';
import { User } from './models/user-model';
import { seedEvents } from './data/seed-events';

async function runSeed() {
  await connectDatabase();

  await Event.deleteMany({});
  await User.deleteMany({});


  const passwordHash = await bcrypt.hash('SeedPass123!', 10);
  const seedUser = await User.create({
    name: 'Sistem Yöneticisi',
    email: 'admin@kampus.edu.tr',
    passwordHash,
  });

 
  const eventsWithOwner = seedEvents.map((ev) => ({
    ...ev,
    owner: seedUser._id,
  }));

 
  const created = await Event.insertMany(eventsWithOwner);
  console.log(`1 kullanıcı ve ${created.length} etkinlik eklendi`);

  await mongoose.disconnect();
}

runSeed().catch((err) => {
  console.error('Seed hatası:', err);
  process.exit(1);
});