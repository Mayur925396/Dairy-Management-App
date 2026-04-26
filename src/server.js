import http from "http";


import app from "./app.js";
import ENV from "./config/env.js";
import connectToDataBase from "./config/dbConnection.js";
import client from "./config/redisConfig.js";
import logger from "./config/logger.js";

const port = ENV.port;
const server = http.createServer(app);

process.on('uncaughtException', (err) => {
    logger.error(`Uncaught Exception Error...`, err);
       process.exit(1);
})

const startServer = async () => {
    try {
        await connectToDataBase();
        await client.connect();

        logger.info("Redis successfully connected")
        server.listen(port, () => {
            logger.info(`Server is running on port ${port}`);
        })
    } catch (err) {
        logger.error('Failed to start server due to', err);

        setTimeout(() => {
            process.exitCode = 1;
        }, 200)

    }
}

startServer();


process.on('unhandledRejection', (err) => {
    logger.error(`Unhandled Rejection Error...`, err)
    server.close(() => {
        setTimeout(() => {
            process.exit(1);
        }, 200)

    })
})


process.on('SIGTERM', () => {
    logger.error(`Sigterm reieved! Server shutting down gracefully!`)
    server.close(() => {
        logger.error("Process Terminated!");
        process.exit(0);
    })
})

process.on('SIGINT', () => {
    logger.error(`SigInt reieved! Server shutting down gracefully!`)
    server.close(() => {
        logger.error("Process Terminated!");
        process.exit(0);
    })
})

