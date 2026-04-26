import express from 'express';
import morgan from "morgan";
import cors from 'cors';
import xss from 'xss';
import hpp from 'hpp';
import helmet from 'helmet';
import { contentSecurityPolicy } from 'helmet';
import cookieParser from "cookie-parser";
import compression from 'compression';

import ENV from './config/env.js';
import logger from "./config/logger.js";
import AppError from './utils/appError.js';
import ERRORS from './constants/errorConstants.js';
import errorHandler from './middlewares/globalErrorHandler.js';
import ROUTES from './constants/apiRoutes.js';

import userRoutes from './routes/userRoutes.js';

const app = express();


//security
app.use(helmet({}))

app.use(hpp());

app.use(cors({
    origin:[ENV.client_base_url1, ENV.client_base_url2],
    credentials:true
}))

//body parser

app.use(express.json({
    limit:'10kb'
}))

app.use(express.urlencoded({
    extended:true,
    limit:'10kb'
}))

app.use(morgan("combined", {
    stream: {
        write: (message) => logger.info(message)
    },
    skip: (req, res) => res.statusCode  < 400
}))

app.use(express.static("public"));

app.disable('etag')

app.use(cookieParser(ENV.cookie_secret_key));



//access client ip

if (ENV.node_env === "production") {
    app.set("trust proxy", 1);
}

app.use(compression({
    threshold:1024,
    level:6,
    filter:(req,res)=>{
        if(req.headers['x-no-compression']) return false;
        return compression.filter(req,res);
    }
}))

//routes

//userRoutes
app.use(`/${ROUTES.USER_ROUTES}`, userRoutes);

app.use((req,res,next)=>{
    next(new AppError(`Can't find ${req.originalUrl} route on this server!`, ERRORS.NOT_FOUND))
})

//global error handler
app.use(errorHandler);

export default app;