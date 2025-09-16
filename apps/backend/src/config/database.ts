import mongoose from 'mongoose';
import dotenv from 'dotenv';

dotenv.config();

mongoose
  .connect(process.env.MONGO_URL ?? 'mongodb://localhost:27017/to-do')
  .then(() => {
    console.log('Connected to MongoDB');
  })
  .catch((err) => {
    console.error('Error connecting to MongoDB', err);
  });

const db = mongoose.connection;

process.on('SIGINT', async () => {
  db.close();
  console.log('MongoDB connection closed due to app termination');
  process.exit(0);
});

export default db;