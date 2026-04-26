import "dotenv/config";

const reqEnvs=["PORT","NODE_ENV" ,"MONGODB_USERNAME","MONGODB_PASSWORD","MONGODB_DATABASE_NAME","REDIS_HOST","REDIS_PORT","REDIS_PASSWORD", 
    "AWS_ACCESS_KEY","AWS_SECRET_KEY","AWS_BUCKET_NAME","AWS_REGION",
"CLIENT_URL_1","CLIENT_URL_2", 'COOKIE_SECRET_KEY','ENCRYPTION_KEY'];


const missingEnvs = reqEnvs.filter(key => !process.env[key]);
if (missingEnvs.length > 0) {
    console.error(`Missing environment variables: ${missingEnvs.join(", ")}`);
    process.exit(1);
}


const ENV= {
    port:Number(process.env.PORT) || 5000,
    node_env:process.env.NODE_ENV,
    db_username: process.env.MONGODB_USERNAME,
    db_password: process.env.MONGODB_PASSWORD,
    db_name:process.env.MONGODB_DATABASE_NAME,
    redis_password:process.env.REDIS_PASSWORD,
    redis_host:process.env.REDIS_HOST,
    redis_port: process.env.REDIS_PORT,
    aws_region:process.env.AWS_REGION,
    aws_access_key:process.env.AWS_ACCESS_KEY,
    aws_secret_access_key:process.env.AWS_SECRET_KEY,
    aws_bucket_name:process.env.AWS_BUCKET_NAME,
    client_base_url1:process.env.CLIENT_URL_1,
    client_base_url2:process.env.CLIENT_URL_2,
    cookie_secret_key:process.env.COOKIE_SECRET_KEY,
    encryption_key:process.env.ENCRYPTION_KEY
}

export default ENV;