import { S3Client } from "@aws-sdk/client-s3";

import ENV from "./env.js";


const s3= new S3Client({
    region:ENV.aws_region,
    credentials:{
        accessKeyId:ENV.aws_access_key,
        secretAccessKey:ENV.aws_secret_access_key
    }
})

export default s3;