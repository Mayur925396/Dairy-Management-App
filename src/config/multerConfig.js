import multer from "multer";

import logger from "./logger.js";
import AppError
  from "../utils/appError.js";
const fileFilter = (req, file, cb) => {
  const allowedMimeTypes = /^(image\/jpeg|image\/jpg|image\/png|image\/webp)$/;
  const allowedExt = /\.(jpeg|jpg|png|webp)$/;
  const extType = allowedTypes.test(file.originalname.toLowerCase());
  const mimeType = allowedMimeTypes.test(file.mimetype);

  if (!extType || !mimeType) {
    logger.warn("Invalid file upload attempt");
    return cb(new AppError("Only image files are allowed!", 400));
  } else {
    cb(null, true)
  }
}

const upload = multer({
  storage: multer.memoryStorage(),
  limits: {
    fileSize: 5 * 1024 * 1024,
    files: 1
  },
  fileFilter
})

export default upload;