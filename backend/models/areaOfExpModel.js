import mongoose from "mongoose";
const areaExpSchema = new mongoose.Schema({
  imageURL: {
    type: String,
  },
  title: {
    type: String,
    required: true,
    unique: true,
  },
});

export default mongoose.model("Area-Of-Exp", areaExpSchema);
