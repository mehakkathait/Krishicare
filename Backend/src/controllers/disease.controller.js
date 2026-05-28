import Disease from "../models/disease.model.js";

export const uploadDisease = async (req, res) => {
  try {
    console.log(req.files); // debug

    const description = req.body.description;

    //  get file safely
    const image = req.file?req.file.filename:null;

    if (!image) {
      return res.status(400).json({ message: "Image is required" });
    }

    const newDisease = await Disease.create({
      description,
      image,
    });

    res.status(201).json({
      message: "Uploaded successfully",
      data: newDisease,
    });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Server error" });
  }
};

// GET
export const getDisease = async (req, res) => {
  const data = await Disease.find();
  res.json(data);
};

