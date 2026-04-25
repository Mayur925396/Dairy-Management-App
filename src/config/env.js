import "dotenv/config";

const reqEnvs=["PORT"];

reqEnvs.forEach((key)=>{
    if(process.env[key]){
        console.error(`Missing Environment variables ${key}`);
        process.exit(1);
    }
})

const ENV= {
    port:Number(process.env.PORT) || 5000,
}

export default ENV;