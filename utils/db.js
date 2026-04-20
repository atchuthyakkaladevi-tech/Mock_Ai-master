import mongoose from 'mongoose';

const connection = {};

async function dbConnect() {
  // Check if we have a connection to the database or if it's currently connecting
  if (connection.isConnected) {
    console.log('Already connected to the database');
    return;
  }

  const mongodbUri = process.env.MONGODB_URI;

  if (!mongodbUri) {
    console.error('Database connection failed: MONGODB_URI is not defined in .env.local');
    process.exit(1);
  }

  try {
    // Attempt to connect to the database
    const db = await mongoose.connect(mongodbUri, {});

    connection.isConnected = db.connections[0].readyState;

    console.log('Database connected successfully');
  } catch (error) {
    console.error('Database connection failed:', error.message);
    if (error.code === 'ECONNREFUSED' || error.message.includes('ECONNREFUSED')) {
      console.error('HINT: This often means your IP is not whitelisted on MongoDB Atlas or the cluster is unreachable.');
    }

    // Graceful exit in case of a connection error
    // Note: In development, you might not want to exit the process, 
    // but the original code had this.
    // process.exit(1);
  }
}

export default dbConnect;
