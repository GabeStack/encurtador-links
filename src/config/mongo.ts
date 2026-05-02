import mongoose from 'mongoose';

export class MongoConnection {
  private static instance: MongoConnection;

  private constructor() {}

  public static getInstance(): MongoConnection {
    if (!MongoConnection.instance) {
      MongoConnection.instance = new MongoConnection();
    }
    return MongoConnection.instance;
  }

  public async connect(): Promise<void> {
    const mongoUrl = process.env.MONGO_URL;
    if (!mongoUrl) {
      throw new Error('MONGO_URL environment variable is not defined');
    }

    try {
      await mongoose.connect(mongoUrl);
      console.log('✅ MongoDB connected successfully');

      // Optional: Listen to connection events for better observability
      mongoose.connection.on('error', (err) => console.error('❌ MongoDB connection error:', err));
      mongoose.connection.on('disconnected', () => console.warn('⚠️ MongoDB disconnected'));
    } catch (error) {
      console.error('❌ Failed to connect to MongoDB:', error);
      process.exit(1);
    }
  }
}