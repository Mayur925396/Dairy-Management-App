import mongoose from 'mongoose';

import logger from "./logger.js";
import ENV from './env.js';


const mongoDbUri = `mongodb+srv://${ENV.db_username}_db_user:${ENV.db_password}@cluster0.t2otnaz.mongodb.net/${ENV.db_name}?appName=Cluster0`;
const connectToDataBase = async () => {
    try {
        await mongoose.connect(mongoDbUri);
        logger.info(`Successfully connected to database: ${mongoose.connection.name}`);

        mongoose.connection.on('connected', () => {
            logger.info('MongoDB Connected');
        });

        mongoose.connection.on('reconnected', () => {
            logger.info('MongoDB Reconnected');
        });
        mongoose.connection.on('disconected', () => {
            logger.error(`Mogodb Disconnected`);

        })
        mongoose.connection.on('error', (err) => {
            logger.error("MongoDb Error!", err);
        })
    } catch (err) {
        logger.error("Failed to connect database", err);
        throw err;
    }
}

export default connectToDataBase;