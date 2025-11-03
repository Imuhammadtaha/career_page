import mongoose from "mongoose";

const jobAppSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
  },
  address: {
    type: String,
    required: true,
  },
  phone: {
    type: Number,
    required: true,
  },
  qualification: {
    type: String,
    required: true,
  },
  institution: {
    type: String,
    required: true,
  },
  cgpa: {
    type: Number,
  },
  certification: {
    type: String,
  },
  Workexperience: {
    type: String,
    required: true,
  },
  resume: {
    type: String,
  },
  coverLetter: {
    type: String,
  },
  designation: {
    type: String,
  },
  onlinePortfolio: {
    type: String,
    required: true,
  },
  videoURL: {
    type: String,
  },
  references: {
    type: String,
  },
  additionalComments: {
    type: String,
  },
  qa: {
    type: String,
  },
});

export default mongoose.model("Job-Applicant", jobAppSchema);
