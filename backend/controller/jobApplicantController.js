import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import jobApplicantModel from "../models/jobApplicantModel.js";
import { upload } from "../middleware/uploadMiddleware.js";

// Get __filename and __dirname equivalent in ES modules
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const applyForJob = async (req, res) => {
  console.log("Starting upload process...");
  upload(req, res, async (err) => {
    if (err) {
      console.error("File upload error:", err);
      return res.status(400).send({ message: "File upload error" });
    }

    try {
      const {
        name,
        email,
        address,
        phone,
        qualification,
        institution,
        cgpa,
        Workexperience,
        designation,
        onlinePortfolio,
        references,
        additionalComments,
        qa,
      } = req.body;

      // Ensure all required fields and files are present
      if (
        !name ||
        !email ||
        !address ||
        !phone ||
        !qualification ||
        !institution ||
        !cgpa ||
        !designation ||
        !Workexperience ||
        !onlinePortfolio ||
        !req.files.video ||
        !req.files.resume
      ) {
        return res.status(400).send({ message: "Every field is mandatory" });
      }

      // Capture the secure URLs from the uploaded files in Cloudinary
      const resumeURL = req.files.resume[0].path;
      const certificationURL = req.files.certification
        ? req.files.certification[0].path
        : null;
      const coverLetterURL = req.files.coverLetter
        ? req.files.coverLetter[0].path
        : null;
      const videoURL = req.files.video[0].path;

      // Check if the user has already applied for this job
      const alreadyApplied = await jobApplicantModel.findOne({
        email,
        designation,
      });
      if (alreadyApplied) {
        return res.status(400).send({
          success: false,
          message: "Already applied for this job",
        });
      }

      // Create a new job application entry in the database
      const newApplication = new jobApplicantModel({
        name,
        email,
        address,
        phone,
        qualification,
        institution,
        cgpa,
        Workexperience,
        designation,
        onlinePortfolio,
        references,
        additionalComments,
        qa,
        resume: resumeURL,
        certification: certificationURL,
        coverLetter: coverLetterURL,
        videoURL: videoURL,
      });

      // Save the new application to the database
      await newApplication.save();
      res.status(200).send({
        success: true,
        message: "Application Submitted Successfully",
      });
    } catch (error) {
      console.error("Application submission error:", error);
      res.status(500).send({
        success: false,
        message: "Error in applying for the job",
        error: error.message,
      });
    }
  });
};

const getAllJobApplicantController = async (req, res) => {
  try {
    const jobApp = await jobApplicantModel.find({}).sort({ createdAt: -1 });
    res.status(200).send({
      success: true,
      message: "Job Applicant Fetched Sucessfully",
      total: jobApp.length,
      jobApp,
    });
  } catch (error) {
    console.log(error);
    res.status(500).send({
      success: false,
      message: "Error in getting all jobs Applicant",
    });
  }
};
export { applyForJob, getAllJobApplicantController };
