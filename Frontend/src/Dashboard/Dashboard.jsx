import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Dashboard/Layout";
import { useNavigate } from "react-router-dom";

const Dashboard = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
  const fetchHistory = async () => {
    try {
      const user = JSON.parse(localStorage.getItem("user"));

const userId = user?._id;

console.log("USER ID:", userId);

if (!userId) return;

const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
const res = await axios.get(`${API_BASE}/history/${userId}`);

setHistory(res.data);

    } catch (err) {
      console.error("Dashboard fetch error:", err);
    }
  };

  fetchHistory();
}, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* HEADER */}
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-green-900">
            🌿 Crop Dashboard
          </h1>
          <p className="text-gray-600 mt-2">
            Monitor your crop health and AI scan insights
          </p>
        </div>

      {/* STATS */}
      <div className="grid md:grid-cols-3 gap-6 mb-10">

        {/* TOTAL SCANS */}
        <div className="bg-gradient-to-br from-green-500 to-emerald-600 text-white p-6 rounded-2xl shadow-lg">
          <p className="text-sm opacity-80">Total Scans</p>
          <h2 className="text-3xl font-bold mt-2">
            {history.length}
          </h2>
        </div>

        {/* RECENT DISEASE */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500 text-sm">Recent Disease</p>
          <h2 className="text-lg font-semibold mt-2 text-green-700">
            {history[0]?.disease || "No data"}
          </h2>
        </div>

        {/* STATUS */}
        <div className="bg-white p-6 rounded-2xl shadow hover:shadow-lg transition">
          <p className="text-gray-500 text-sm">System Status</p>
          <h2 className="text-green-600 font-semibold mt-2">
            🟢 Running
          </h2>
        </div>

      </div>

      {/* QUICK ACTION */}
      <div className="bg-white rounded-2xl shadow p-6 mb-10 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h3 className="text-lg font-semibold text-green-800">
            New Scan
          </h3>
          <p className="text-sm text-gray-500">
            Upload a new crop image for AI analysis
          </p>
        </div>

        <button
          onClick={() => navigate("/upload")}
          className="bg-green-600 hover:bg-green-700 text-white px-5 py-2.5 rounded-xl font-medium transition"
        >
          Upload Now
        </button>
      </div>

      {/* RECENT HISTORY */}
      <div>
        <div className="flex justify-between items-center mb-6">
          <h2 className="text-2xl font-bold text-green-800">
            🌱 Recent Scans
          </h2>

          <button
            onClick={() => navigate("/history")}
            className="text-green-600 text-sm font-medium hover:underline"
          >
            View All →
          </button>
        </div>

        {history.length === 0 ? (
          <div className="bg-white p-10 rounded-2xl text-center shadow">
            <p className="text-gray-500">
              No scans yet. Upload your first crop image 🌿
            </p>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-6">

            {history.slice(0, 3).map((item, i) => (
              <div
                key={i}
                onClick={() =>
                  navigate("/chatbot", {
                    state: { data: item, image: item.image }
                  })
                }
                className="bg-white rounded-2xl shadow hover:shadow-xl cursor-pointer overflow-hidden transition transform hover:-translate-y-1 group"
              >
                <div className="relative">
                  <img
                    src={`${(import.meta.env.VITE_API_BASE || "http://localhost:4000")}${item.image}`}
                    alt=""
                    className="h-40 w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition"></div>
                </div>

                <div className="p-4">
                  <h3 className="text-green-700 font-semibold">
                    {item.disease}
                  </h3>

                  <p className="text-xs text-gray-400 mt-2">
                    {new Date(item.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}

          </div>
        )}
      </div>
    </div>
    </Layout>
  );
};

export default Dashboard;