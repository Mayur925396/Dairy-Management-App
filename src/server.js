import http from "http";


import app from "./app.js";
import ENV from "./config/env.js";

const port= ENV.port;
const server= http.createServer(app);
const startServer= ()=>{
    try{
        server.listen(port,()=>{
            console.log(`Server is running on port ${port}`)
        })
    }catch(err){
        console.error(`Failed to start server due to ${err}`);
        process.exit(1);
    }
}

startServer();




