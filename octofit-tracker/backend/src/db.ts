import mongoose from 'mongoose';

const uri = process.env.MONGODB_URI ?? 'mongodb://127.0.0.1:27017/octofit-tracker';

export async function connectDatabase() {
  await mongoose.connect(uri);
  console.log(`MongoDB connected to ${uri}`);
}
