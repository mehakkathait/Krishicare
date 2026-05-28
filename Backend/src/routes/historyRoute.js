import express from "express";
import History from "../models/History.js";

const router = express.Router();

// GET user history
router.get("/:userId", async (req, res) => {
  try {
    const history = await History.find({
      userId: req.params.userId
    }).sort({ createdAt: -1 });

    res.json(history);
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch history" });
  }
});

export default router;