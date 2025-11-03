import mongoose from "mongoose";
const timeSchema = new mongoose.Schema({
  imageURL: {
    type: String,
  },
  title: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.model("time", timeSchema);
