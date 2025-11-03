import { v2 as cloudinary } from "cloudinary";
import { CloudinaryStorage } from "multer-storage-cloudinary";

// Cloudinary configuration
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

//Cloudinary Storage For Area of Expertise & Team & Time
const areaOfExpertiseStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "All Expertises",
    resource_type: "image",
    format: async () => "webp",
    public_id: (req, file) => `${Date.now()}_${file.originalname}`,
  },
});

const teamPicStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "Team Pic",
    resource_type: "image",
    format: async () => "webp",
    public_id: (req, file) => `${Date.now()}_${file.originalname}`,
  },
});

const timePicStorage = new CloudinaryStorage({
  cloudinary,
  params: {
    folder: "Team Pic",
    resource_type: "image",
    format: async () => "webp",
    public_id: (req, file) => `${Date.now()}_${file.originalname}`,
  },
});

export { areaOfExpertiseStorage, timePicStorage, teamPicStorage };
