import mongoose from 'mongoose'

const dbConnect = async () => {
  try {
    const connectionInstance = await mongoose.connect(`${process.env.MONGODB_URI}`)
    console.log(`MongoDB connected!\n
      host: ${connectionInstance.connection.host}`);
  } catch (error) {
    console.log('MongoDB connections failed:', error);
    process.exit(1);
  }
}

export default dbConnect
