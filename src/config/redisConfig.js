import { createClient } from "redis";

import ENV from "./env.js";

const client= createClient({
    username:'default',
    password:ENV.redis_password,
    socket:{
        port:ENV.redis_port,
        host:ENV.redis_host
    }
})

export default client;