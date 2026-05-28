import mongoose from "mongoose";

const diseaseSchema = new mongoose.Schema(
  {
    
    description: {
      type: String,
    },

    image: {
      type: String, 
      required: true,
    },
  },
  {
    timestamps: true, 
  }
);

export default mongoose.model("Disease", diseaseSchema);