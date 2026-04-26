import ENV from "../config/env";
import ERRORS from "../constants/errorConstants";
import AppError from "../utils/appError";
import logger from "../config/logger";

const errorHandler= (err,req,res,next)=>{
let error={...err};

if(err.name==="CastError") error= handleCastError(error);
if(err.code===11000) error= handleDuplicationError(error);
if(err.name==="ValidationError") error= handleValidationErrors(error);

const statusCode= error.statusCode || ERRORS.INTERNAL_SERVER_ERROR;
const message= error.isOperational? error.message : 'Something went wrong!';
if(!error.isOperational) {
    logger.error(`Unexpected error occurred!`, err);
}

res.status(statusCode).json({
    message,
    statusCode,
    status:error.status || 'error',
    error:true,
    ...ENV.node_env=="development" && {stackTrace:error.stack}
})
}

const handleCastError=(err)=>{
    return new AppError(`Invalid ${err.path}: ${err.value}`, ERRORS.BAD_REQUEST)
}


const handleValidationErrors=(err)=>{
    const messages= Object.values(err.errors).map(el=> el.message);
    
    return new AppError(`Validation Failed: ${messages.join(", ")}`, ERRORS.VALIDATION_ERROR)
}


const handleDuplicationError=(err)=>{
    const field= Object.keys(err.keyValue)[0];
    const value = err.keyValue[field];
    return new AppError(`${field} "${value}" already exists!`,ERRORS.DUPLICATION_ERROR)
}

export default errorHandler;