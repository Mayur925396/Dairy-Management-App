import path from 'path';
import fs from 'fs';
import winston from 'winston';
import { MongoDB } from 'winston-mongodb';
import 'winston-daily-rotate-file';

import ENV from './env.js';

if(!fs.existsSync("logs")){
   fs.mkdirSync('logs', {recursive:true});
}
const transport= new winston.transports.DailyRotateFile({
 filename:path.join("logs", "log_%DATE%.log"),
 datePattern:'YYYY-MM-DD',
 zippedArchive:true,
 maxSize:'20m',
 maxFiles:'15d',
 format: winston.format.combine(
    winston.format.timestamp(),
    winston.format.errors({stack:true}),
    winston.format.json()
 )
})

const transports= [transport];

const consoleTransport= new winston.transports.Console({
 format:winston.format.combine(
    winston.format.colorize({all:true}),
    winston.format.timestamp({format:'YYYY-MM-DD HH:mm:ss'}),
    winston.format.printf(({level, timestamp, message, stack})=>{
        return `${timestamp} [${level}]: ${message || stack}`
    })
 )
})

if(ENV.node_env=="development") {
    transports.push(consoleTransport)
}

const uri= `mongodb+srv://${ENV.db_username}_db_user:${ENV.db_password}@cluster0.t2otnaz.mongodb.net/${ENV.db_name}?appName=Cluster0`;
if(ENV.db_username && ENV.db_password && ENV.db_name){
const mongodbTransport= new MongoDB({
    db:uri,
    level:"error",
    collection:"logs",
    tryReconnect:true,
    format:winston.format.combine(
        winston.format.timestamp(),
        winston.format.errors({stack:true}),
        winston.format.json()
    )
})

transports.push(mongodbTransport)
}

const logger= winston.createLogger({
    level: ENV.node_env=="development"? 'debug': 'warn',
    format:winston.format.combine(
        winston.format.errors({stack:true})
    ),
    transports
})

export default logger;