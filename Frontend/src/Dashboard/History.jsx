import { useEffect, useState } from "react";
import axios from "axios";
import Layout from "../Dashboard/Layout";
import { useNavigate } from "react-router-dom";

const History = () => {
  const [history, setHistory] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchHistory = async () => {
      const user = JSON.parse(localStorage.getItem("user"));
      const userId = user?._id;

      if (!userId) return;

      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";
      const res = await axios.get(`${API_BASE}/history/${userId}`);

      setHistory(res.data);
    };

    fetchHistory();
  }, []);

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <h1 className="text-2xl font-bold mb-6">Scan History</h1>

        <div className="grid md:grid-cols-3 gap-6">
        {history.map((item, i) => (
          <div
            key={i}
            onClick={() =>
             navigate("/chatbot", {
  state: { 
    data: item, 
    image: item.image
      ? `${(import.meta.env.VITE_API_BASE || "http://localhost:4000")}${item.image}`
      : null
  }
})
            }
            className="bg-white/80 backdrop-blur-lg rounded-3xl shadow-lg hover:shadow-xl hover:scale-[1.03] transition-all duration-300 cursor-pointer overflow-hidden border border-green-100"
          >
            <img
  src={
    item.image
      ? `${(import.meta.env.VITE_API_BASE || "http://localhost:4000")}${item.image}`
      : "/no-image.png"
  }
  className="h-44 w-full object-cover"
/>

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
      </div>
    </Layout>
  );
};

export default History;