import mongoose from "mongoose";

const HighlightSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true,
  },
  desc: {
    type: String,
    required: true,
  },
});

export default mongoose.models.Highlight ||
  mongoose.model("Highlight", HighlightSchema);
