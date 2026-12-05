const mongoose = require('mongoose');
const { ensureDemoAccountsInMongo } = require('../services/demoAccountService');

// Configure Mongoose to prevent buffering queries when disconnected
mongoose.set('bufferCommands', false);
mongoose.set('bufferTimeoutMS', 1000);

let connectPromise = null;
let demoSeedDone = false;
let lastFailureAt = 0;
const RETRY_COOLDOWN_MS = 15000;

const connectDB = async () => {
  if (mongoose.connection.readyState === 1) {
    return true;
  }

  if (connectPromise) {
    return connectPromise;
  }

  // Avoid blocking local offline fallback requests with repeated immediate connection retries
  if (lastFailureAt && Date.now() - lastFailureAt < RETRY_COOLDOWN_MS && !process.env.MONGODB_URI) {
    return false;
  }

  const mongoUri = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/skillproof_ai';

  connectPromise = (async () => {
    try {
      const conn = await mongoose.connect(mongoUri, {
        serverSelectionTimeoutMS: process.env.MONGODB_URI ? 5000 : 2000,
      });
      lastFailureAt = 0;
      console.log(`[MongoDB] Connected successfully to: ${conn.connection.host}/${conn.connection.name}`);

      if (!demoSeedDone) {
        try {
          await ensureDemoAccountsInMongo();
          demoSeedDone = true;
        } catch (seedErr) {
          console.warn('[MongoDB Demo Seed Warning]', seedErr.message);
        }
      }
      return true;
    } catch (error) {
      lastFailureAt = Date.now();
      console.warn(`[MongoDB Connection Warning] Could not connect to MongoDB: ${error.message}`);
      console.warn('[MongoDB] Running seamlessly with fallback storage where permitted.');
      return false;
    } finally {
      connectPromise = null;
    }
  })();

  return connectPromise;
};

module.exports = connectDB;
