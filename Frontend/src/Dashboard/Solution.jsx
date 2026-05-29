// import React, { useState } from "react";
// import axios from "axios";
// import { useNavigate } from "react-router-dom";
// import Chatbot from "../component/Chatbot";

// const Solution = () => {
//   const navigate = useNavigate();
//   const [file, setFile] = useState(null);
//   const [result, setResult] = useState(null);
//   const [showChat, setShowChat] = useState(false);
//   const [loading, setLoading] = useState(false);
//   const [preview, setPreview] = useState(null);

//   const handleUpload = async () => {
//     if (!file) {
//       alert("Please select an image");
//       return;
//     }

//     try {
//       setLoading(true);

//       const formData = new FormData();
//       formData.append("image", file);

//       const res = await axios.post(
//         "http://localhost:4000/disease/upload",
//         formData
//       );

//       setResult(res.data);



// // pass AI reply also
// setResult({
//   ...res.data,
//   aiReply: aiRes.data.reply
// });

// // setShowChat(true);
// navigate("/chatbot", {
//   state: {
//     data: {
//       ...res.data,
//       aiReply: aiRes.data.reply
//     },
//     image: preview
//   }
// });
//     } catch (err) {
//       console.log(err);
//       alert("Upload failed");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//   <>
//     {!showChat && (
//       <section className="relative min-h-screen bg-gradient-to-br from-green-50 via-white to-emerald-100 pt-24 pb-16 overflow-hidden">

//         {/* subtle grid */}
//         <div className="absolute inset-0 opacity-[0.03]"
//           style={{
//             backgroundImage:
//               "linear-gradient(#16a34a 1px, transparent 1px), linear-gradient(90deg, #16a34a 1px, transparent 1px)",
//             backgroundSize: "60px 60px",
//           }}
//         />

//         <div className="max-w-5xl mx-auto px-6 relative z-10">

//           {/* Heading */}
//           <div className="text-center mb-10">
//             <h1 className="text-3xl sm:text-4xl font-extrabold text-green-900">
//               🌿 Detect Crop Disease Instantly
//             </h1>
//             <p className="text-gray-600 mt-3 text-lg">
//               Upload a leaf image and get AI-powered diagnosis with treatment advice.
//             </p>
//           </div>

//           {/* Card */}
//           <div className="bg-white rounded-3xl shadow-xl border border-green-100 p-8 max-w-xl mx-auto">

//             {/* Upload area */}
//             <label className="flex flex-col items-center justify-center border-2 border-dashed border-green-300 rounded-2xl p-6 cursor-pointer hover:bg-green-50 transition overflow-hidden">

//   {!preview ? (
//     <>
//       <span className="text-green-600 text-3xl mb-2">📸</span>
//       <span className="text-gray-600 text-sm">
//         Click to upload or drag image
//       </span>
//     </>
//   ) : (
//     <img
//       src={preview}
//       alt="preview"
//       className="w-full h-48 object-cover rounded-xl"
//     />
//   )}

//               <input
//                 type="file"
// onChange={(e) => {
//   const selectedFile = e.target.files[0];

//   if (!selectedFile) return;

//   // ✅ Allow only jpeg/png
//   if (
//     selectedFile.type !== "image/jpeg" &&
//     selectedFile.type !== "image/png"
//   ) {
//     alert("Only JPG and PNG images are allowed");
//     return;
//   }

//   setFile(selectedFile);
//   setPreview(URL.createObjectURL(selectedFile));
// }}
//                 className="hidden"
//               />
//             </label>

//             {/* Preview */}
//             {file && (
//               <div className="mt-4 text-center">
//                 <p className="text-sm text-gray-500">Selected:</p>
//                 <p className="text-green-700 font-medium">{file.name}</p>
//               </div>
//             )}

//             {/* Button */}
//             <button
//               onClick={handleUpload}
//               className="w-full mt-6 bg-green-600 hover:bg-green-700 text-white py-3 rounded-2xl font-semibold shadow-md hover:shadow-lg transition-all duration-300"
//             >
//               {loading ? "🌿 Analyzing..." : "Upload & Detect"}
//             </button>

//           </div>
//         </div>
//       </section>
//     )}

//   </>
// );
// };

// export default Solution;

import React, { useState, useEffect } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Sidebar from "../Dashboard/Sidebar";

const Solution = () => {
  const navigate = useNavigate();

  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState(null);
  const [loading, setLoading] = useState(false);
  const [history, setHistory] = useState([]);

  useEffect(() => {
    const fetchHistory = async () => {
      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
      const res = await axios.get(`${API_BASE}/history/123`);
      setHistory(res.data);
    };
    fetchHistory();
  }, []);

  const handleFileChange = (e) => {
    const selected = e.target.files[0];
    if (!selected) return;

    if (
      selected.type !== "image/jpeg" &&
      selected.type !== "image/png"
    ) {
      alert("Only JPG/PNG allowed");
      return;
    }

    setFile(selected);
    setPreview(URL.createObjectURL(selected));
  };

  const handleUpload = async () => {
  if (!file) return alert("Upload image");

  try {
    setLoading(true);

    const user = JSON.parse(localStorage.getItem("user"));

    if (!user?._id) {
      alert("User not logged in");
      return;
    }

    const formData = new FormData();
    formData.append("image", file);
    formData.append("userId", user._id);

    const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

    const res = await axios.post(`${API_BASE}/disease/upload`, formData);

    navigate("/chatbot", {
      state: { data: res.data, image: preview }
    });

  } catch (err) {
    console.error("UPLOAD ERROR:", err);
    alert("Upload failed");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen lg:flex">

      {/* SIDEBAR */}
      <Sidebar />

      {/* MAIN CONTENT */}
      <div className="lg:ml-64 w-full min-h-screen bg-gradient-to-br from-green-50 to-emerald-100 p-6 sm:p-8">
        <div className="max-w-7xl mx-auto">
          {/* HEADER */}
          <div className="mb-8">
            <h1 className="text-3xl sm:text-4xl font-bold text-green-900">
              Crop Dashboard
            </h1>
            <p className="text-gray-600 mt-2 max-w-2xl">
              Monitor and manage your crop health
            </p>
          </div>

          {/* STATS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6 mb-10">

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
    <p className="text-gray-500">Total Scans</p>
    <h2 className="text-3xl font-bold text-green-700">
      {history.length}
    </h2>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
    <p className="text-gray-500">Recent Disease</p>
    <h2 className="text-lg font-semibold">
      {history[0]?.disease || "-"}
    </h2>
  </div>

  <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
    <p className="text-gray-500">System Status</p>
    <h2 className="text-green-600 font-semibold">
      🟢 Running
    </h2>
  </div>

</div>

        {/* UPLOAD CARD */}
     {/* MAIN GRID */}
<div className="grid lg:grid-cols-3 gap-8">

  {/* LEFT: UPLOAD PANEL */}
  <div className="bg-white rounded-3xl shadow-lg p-6 h-fit">

    <h2 className="text-lg font-semibold text-green-800 mb-4">
      📤 New Scan
    </h2>

    <label className="flex flex-col items-center justify-center border-2 border-dashed border-green-300 rounded-2xl p-6 cursor-pointer hover:bg-green-50 transition">

      {!preview ? (
        <>
          <span className="text-3xl mb-2">📸</span>
          <p className="text-gray-600 text-sm text-center">
            Click or drag image to upload
          </p>
        </>
      ) : (
        <img
          src={preview}
          alt="preview"
          className="w-full h-40 object-cover rounded-xl"
        />
      )}

      <input type="file" onChange={handleFileChange} hidden />
    </label>

    <button
      onClick={handleUpload}
      disabled={loading}
      className="w-full mt-5 bg-green-600 hover:bg-green-700 text-white py-2.5 rounded-xl font-semibold transition hover:scale-105"
    >
      {loading ? "Analyzing..." : "Upload"}
    </button>

  </div>

  {/* RIGHT: HISTORY */}
  <div className="lg:col-span-2">

    <div className="flex justify-between items-center mb-6">
      <h2 className="text-2xl font-bold text-green-800">
        🌿 Scan History
      </h2>

      <span className="text-sm text-gray-500">
        {history.length} records
      </span>
    </div>

    {history.length === 0 ? (
      <div className="bg-white p-10 rounded-2xl text-center shadow">
        <p className="text-gray-500">No scans yet</p>
      </div>
    ) : (
      <div className="grid md:grid-cols-2 gap-6">

        {history.map((item, i) => (
          <div
            key={i}
            onClick={() =>
              navigate("/chatbot", {
                state: {
                  data: item,
                  image: item.image
                }
              })
            }
            className="bg-white rounded-2xl shadow hover:shadow-2xl cursor-pointer overflow-hidden transition transform hover:-translate-y-1 group"
          >
            <div className="relative">
              <img
                src={`${(import.meta.env.VITE_API_BASE || "http://localhost:4000")}${item.image}`}
                alt=""
                className="h-44 w-full object-cover"
              />

              {/* overlay effect */}
              <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>
            </div>

            <div className="p-4">
              <h3 className="text-green-700 font-semibold text-lg">
                {item.disease}
              </h3>

              <p className="text-sm text-gray-500 mt-1 line-clamp-2">
                {item.aiReply}
              </p>

              <div className="flex justify-between items-center mt-3">
                <span className="text-xs text-gray-400">
                  {new Date(item.createdAt).toLocaleDateString()}
                </span>

                <span className="text-green-600 text-sm font-medium">
                  View →
                </span>
              </div>
            </div>
          </div>
        ))}

      </div>
    )}

  </div>

</div>

      </div>
    </div>
  );
};

export default Solution;