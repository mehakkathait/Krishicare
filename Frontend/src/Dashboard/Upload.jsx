import { useState } from "react";
import axios from "axios";
import Layout from "../Dashboard/Layout";
import { useNavigate } from "react-router-dom";

const Upload = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
    if (!file) return alert("Upload image");

    try {
      setLoading(true);

      const user = JSON.parse(localStorage.getItem("user"));

const formData = new FormData();
formData.append("image", file);
formData.append("userId", user._id);

      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

      const res = await axios.post(
        `${API_BASE}/disease/upload`,
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      navigate("/chatbot", {
        state: { data: res.data, image: preview }
      });

    } catch (err) {
      alert("Upload failed");
    } finally {
      setLoading(false);
    }
  };

  return (
  <Layout>
    <div className="max-w-3xl mx-auto px-4 sm:px-6">

      {/* HEADER */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-green-900">
          Upload Crop Image 🌿
        </h1>
        <p className="text-gray-600 mt-2">
          Upload a leaf image to detect disease using AI
        </p>
      </div>

      {/* UPLOAD CARD */}
      <div className="bg-white/80 backdrop-blur-lg border border-green-100 rounded-3xl shadow-xl p-6 sm:p-8">

        {/* UPLOAD BOX */}
        <label className="flex flex-col items-center justify-center border-2 border-dashed border-green-300 rounded-2xl p-8 cursor-pointer hover:bg-green-50 transition overflow-hidden">

          {!preview ? (
            <>
              <span className="text-4xl mb-3">📸</span>
              <p className="text-gray-600 text-center">
                Click or drag image to upload
              </p>
              <p className="text-xs text-gray-400 mt-1">
                Supports JPG, PNG
              </p>
            </>
          ) : (
            <img
              src={preview}
              alt="preview"
              className="w-full h-56 object-cover rounded-xl"
            />
          )}

          <input type="file" onChange={handleFileChange} hidden />
        </label>

        {/* FILE NAME */}
        {file && (
          <div className="mt-4 text-center">
            <p className="text-sm text-gray-500">Selected File</p>
            <p className="text-green-700 font-medium">{file.name}</p>
          </div>
        )}

        {/* BUTTON */}
        <button
          onClick={handleUpload}
          disabled={loading}
          className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-300 disabled:opacity-50"
        >
          {loading ? "🌿 Analyzing..." : "Upload & Detect"}
        </button>

      </div>

      {/* EXTRA INFO */}
      <div className="mt-6 text-sm text-gray-500 text-center">
        Tip: Upload a clear leaf image for better accuracy 🌱
      </div>

    </div>
  </Layout>
);
};

export default Upload;