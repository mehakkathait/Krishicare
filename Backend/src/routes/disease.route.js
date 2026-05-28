import History from "../models/History.js";
import express from "express";
import multer from "multer";
import path from "path";
import axios from "axios";
import fs from "fs";
import FormData from "form-data";

const router = express.Router();

// create uploads folder storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "uploads/");
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  },
});

const upload = multer({ storage });

// 🔄 Retry helper with exponential backoff
const retryPlantNetAPI = async (filePath, maxRetries = 3) => {
  let lastError;
  
  for (let attempt = 1; attempt <= maxRetries; attempt++) {
    try {
      const form = new FormData();
      form.append("images", fs.createReadStream(filePath));

      console.log(`🌿 PlantNet API attempt ${attempt}/${maxRetries}...`);
      
      const response = await axios.post(
        `https://my-api.plantnet.org/v2/identify/all?api-key=${process.env.PLANTNET_API_KEY}`,
        form,
        { 
          headers: form.getHeaders(),
          timeout: 15000
        }
      );

      return response.data;
    } catch (err) {
      lastError = err;
      console.error(`❌ PlantNet attempt ${attempt} failed:`, err.message);
      
      if (attempt < maxRetries) {
        const delayMs = Math.pow(2, attempt) * 1000;
        console.log(`⏳ Retrying in ${delayMs}ms...`);
        await new Promise(resolve => setTimeout(resolve, delayMs));
      }
    }
  }
  
  throw lastError;
};

// 🎯 Process PlantNet results with confidence threshold
const processPlantNetResults = (data) => {
  const CONFIDENCE_THRESHOLD = 0.5; // 50% minimum confidence
  const results = data?.results || [];

  if (results.length === 0) {
    return { diseaseName: "No plant detected", confidence: 0, score: 0 };
  }

  // 🔍 Find first result above confidence threshold
  for (let result of results) {
    const score = result.score || 0;
    
    if (score >= CONFIDENCE_THRESHOLD) {
      const diseaseName =
        result.species?.commonNames?.[0] ||
        result.species?.scientificNameWithoutAuthor ||
        "Unknown Plant";

      return {
        diseaseName,
        confidence: (score * 100).toFixed(2) + "%",
        score: score
      };
    }
  }

  // ⚠️ No result met threshold
  console.warn(`⚠️ Best match only ${(results[0].score * 100).toFixed(0)}% confident (threshold: 50%)`);
  return {
    diseaseName: "Detection uncertain - please try a clearer image",
    confidence: (results[0].score * 100).toFixed(2) + "%",
    score: results[0].score
  };
};

router.post("/upload", upload.single("image"), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "No file uploaded" });
    }

    const userId = req.body.userId;

    if (!userId) {
      return res.status(400).json({ error: "User ID missing" });
    }

    console.log(`📤 Processing image for user: ${userId}`);

    // 🌿 PlantNet API with retry logic
    let diseaseName = "Unknown";
    let confidence = "0%";
    let plantNetSuccess = false;

    try {
      const plantNetData = await retryPlantNetAPI(req.file.path);
      const processed = processPlantNetResults(plantNetData);
      
      diseaseName = processed.diseaseName;
      confidence = processed.confidence;
      plantNetSuccess = processed.score >= 0.5;

      console.log(`✅ PlantNet result: ${diseaseName} (${confidence})`);
    } catch (err) {
      console.error(`🚫 PlantNet failed after retries:`, err.message);
      diseaseName = "Unable to detect - please try again";
    }

    // 🤖 AI analysis
    let aiReply = "No AI response available";

    try {
      console.log(`🤖 Calling AI for disease: ${diseaseName}`);
      
      const aiRes = await axios.post("http://localhost:4000/chat", {
        disease: diseaseName,
        message: "Please analyze this disease"
      }, { timeout: 30000 });

      aiReply = aiRes.data.reply;
      console.log(`✅ AI response received (${aiReply.length} chars)`);
    } catch (err) {
      console.error(`❌ AI call failed:`, err.message);
      aiReply = "AI analysis unavailable. Please consult an agricultural expert.";
    }

    const imageUrl = `/uploads/${req.file.filename}`;

    // Check for duplicates
    const existing = await History.findOne({
      userId,
      disease: diseaseName
    });

    if (existing) {
      console.log(`📦 Duplicate found, returning existing record`);
      return res.json(existing);
    }

    // Save new record
    const saved = await History.create({
      userId,
      image: imageUrl,
      disease: diseaseName,
      confidence,
      plantNetConfident: plantNetSuccess,
      aiReply,
      detectedAt: new Date()
    });

    console.log(`💾 Record saved for disease: ${diseaseName}`);
    res.json(saved);

  } catch (err) {
    console.error(`💥 FULL ERROR in upload:`, err.message, err.stack);
    res.status(500).json({
      error: "Upload failed",
      message: err.message
    });
  }
});
export default router;
