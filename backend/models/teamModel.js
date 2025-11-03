import mongoose from "mongoose";
const teamSchema = new mongoose.Schema({
  imageURL: {
    type: String,
  },
  title: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.model("team", teamSchema);
