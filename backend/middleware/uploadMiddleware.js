import multer from "multer";
import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

// Cloudinary storage configuration
const cloudinaryStorage = new CloudinaryStorage({
  cloudinary,
  params: (req, file) => {
    let resourceType = "auto";
    let format;

    if (file.mimetype.startsWith("video/")) {
      resourceType = "video";
      format = "mp4";
    } else if (file.mimetype === "application/pdf") {
      resourceType = "image";
      format = "png";
    }

    return {
      folder: "job_applications",
      resource_type: resourceType,
      format: format, // Use the correct format
      public_id: `${Date.now()}_${file.originalname.replace(
        /[^a-zA-Z0-9.\-_]/g,
        "_"
      )}`,
    };
  },
});

const upload = multer({
  storage: cloudinaryStorage,
  limits: { fileSize: 5 * 1024 * 1024 }, // 5 MB limit
  fileFilter: (req, file, cb) => {
    if (
      file.mimetype.startsWith("video/") ||
      file.mimetype === "application/pdf"
    ) {
      cb(null, true);
    } else {
      cb(new Error("Only PDFs and videos are allowed"));
    }
  },
}).fields([
  { name: "resume", maxCount: 1 },
  { name: "certification", maxCount: 1 },
  { name: "coverLetter", maxCount: 1 },
  { name: "video", maxCount: 1 },
]);

export { upload };
