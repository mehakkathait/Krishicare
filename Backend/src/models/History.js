import mongoose from "mongoose";

const historySchema = new mongoose.Schema({
  userId: String,
  image: String,
  disease: String,
  confidence: {
    type: String,
    default: "0%"
  },
  plantNetConfident: {
    type: Boolean,
    default: false
  },
  aiReply: {
    type: String,
    default: ""
  },

  messages: [
    {
      role: String,   // "user" or "assistant"
      content: String
    }
  ],

  detectedAt: {
    type: Date,
    default: Date.now
  },

  createdAt: {
    type: Date,
    default: Date.now
  }
});

export default mongoose.model("History", historySchema);