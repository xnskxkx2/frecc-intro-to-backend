import app from './app.js';
import dbConnect from './config/database.js';
import dotenv from 'dotenv';

dotenv.config({
  path: '.env'
})

const startServer = async () => {
  try {
    await dbConnect();

    app.on('error', (error) => {
      console.log("error:", error);
      throw error;
    });

    const port = process.env.PORT || 8000;

    app.listen(port, () => {
      console.log(`Server's running on port: ${port}`)
    });
  }
  catch (error) {
    console.log('MongoDB connection failed', error);
  }
}

startServer();
