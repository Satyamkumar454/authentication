import mongoose from 'mongoose';

let isConnected = false;

export async function connect() {
    try {
        if (isConnected || mongoose.connections[0].readyState) {
            isConnected = true;
            return;
        }

        const mongoUri = process.env.MONGO_URI;

        if (!mongoUri) {
            throw new Error("MONGO_URI is not configured.");
        }

        await mongoose.connect(mongoUri);
        isConnected = true;
        const connection = mongoose.connection;

        connection.once('connected', () => {
            console.info('MongoDB connected successfully');
        })

        connection.on('error', (err) => {
            console.error('MongoDB connection error. Please make sure MongoDB is running. ' + err);
        })

    } catch (error) {
        console.error('MongoDB connection failed.', error);
        throw error;
        
    }


}
