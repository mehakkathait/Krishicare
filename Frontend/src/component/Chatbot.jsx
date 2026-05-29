import { useState, useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export default function Chatbot() {
  const { state } = useLocation();
  const navigate = useNavigate();

  const data = state?.data;
  const image = state?.image;

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      content:
        "Hello! I can help you understand your crop disease. Ask me about treatment, causes, or prevention 🌿"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // 🌍 Language state
  const [language, setLanguage] = useState("English");
  const [translated, setTranslated] = useState("");
  const [translating, setTranslating] = useState(false);

  const bottomRef = useRef(null);
  const hasGenerated = useRef(false);

  // Show AI response from upload
  useEffect(() => {
  if (data?.messages) {
    setMessages(
      data.messages.map((msg) => ({
        role: msg.role,
        content: cleanText(msg.content)
      }))
    );
  }
}, [data]);

//AUTO GENERATE RESPONSE
useEffect(() => {
  const autoGenerate = async () => {

    // 🚫 STOP if coming from history
    if (data?.messages && data.messages.length > 0) return;

    // 🚫 STOP if no disease
    if (!data?.disease) return;

    // 🚫 STOP if already generated once (IMPORTANT)
    if (hasGenerated.current) return;
    hasGenerated.current = true;

    const user = JSON.parse(localStorage.getItem("user"));

    try {
      const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

      const res = await fetch(`${API_BASE}/chat`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          message: "",
          disease: data.disease,
          userId: user?._id,
          image: image
        })
      });

      const responseData = await res.json();

      const cleaned = cleanText(responseData.reply || "No response");

      setMessages((prev) => {
        // 🚫 prevent duplicate UI render
        if (prev.some(m => m.content === cleaned)) {
          return prev;
        }

        return [
          ...prev,
          {
            role: "assistant",
            content: cleaned
          }
        ];
      });

    } catch (err) {
      console.error("AUTO GENERATE ERROR:", err);
    }
  };

  autoGenerate();
}, [data]);

  // Auto scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  // TRANSLATION FUNCTION
 const translateText = async (text, lang) => {
  try {
    const user = JSON.parse(localStorage.getItem("user"));

    const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

    const res = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: `
Translate the following agriculture response into ${lang}.

IMPORTANT RULES:
- Keep SAME format
- Keep headings
- Keep bullet points

TEXT:
${text}
        `,
        userId: user?._id,       
        disease: null,
        isTranslation: true 

      })
    });

    const data = await res.json();
    return cleanText(data.reply);

  } catch (err) {
    return "Translation failed";
  }
};

  // AUTO TRANSLATE
  useEffect(() => {
  const lastBotMessage = messages
    .filter((m) => m.role === "assistant")
    .slice(-1)[0];

  if (!lastBotMessage) return;

  if (language === "English") {
    setTranslated("");
    return;
  }

  const runTranslation = async () => {
    setTranslating(true); 

    const translatedText = await translateText(
      lastBotMessage.content,
      language
    );

    setTranslated(translatedText);
    setTranslating(false);
  };

  runTranslation();
}, [language, messages]);

  // SEND MESSAGE
  const sendMessage = async () => {
  if (!input.trim()) return;

  const user = JSON.parse(localStorage.getItem("user"));
console.log("USER FROM STORAGE:", user);

  const userMsg = { role: "user", content: input };
  const updated = [...messages, userMsg];

  setMessages(updated);
  setInput("");
  setLoading(true);

  try {
    const API_BASE = import.meta.env.VITE_API_BASE || "http://localhost:4000";

    const res = await fetch(`${API_BASE}/chat`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        message: input,
        disease: data?.disease,
        userId: user?._id 
      })
    });

    const responseData = await res.json();

    const botMsg = {
      role: "assistant",
      content: cleanText(responseData.reply || "No response")
    };

    setMessages((prev) => {
  if (prev.some(m => m.content === botMsg.content)) {
    return prev; // 🚫 stop duplicate
  }

  return [...prev, botMsg];
});

  } catch (err) {
    setMessages((prev) => [
      ...prev,
      { role: "assistant", content: "Error: " + err.message }
    ]);
  }

  setLoading(false);
};

const cleanText = (text) => {
  return text
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/#/g, "")

    // Convert numbered steps → clean format
    .replace(/\n?\d+\.\s+/g, "\n• ")

    // Ensure all bullets start on new line
    .replace(/- /g, "\n- ")

    // Fix headings spacing
    .replace(
      /(What is it:|Main Causes:|Symptoms:|Best Treatment:|Prevention Tips:)/g,
      "\n$1\n"
    )

    // Remove extra blank lines
    .replace(/\n{3,}/g, "\n\n")

    .trim();
};
  return (
  <div className="flex flex-col h-screen bg-gradient-to-br from-green-50 via-white to-green-100">
    {/* HEADER */}
    <div className="flex items-center justify-between px-6 py-4 bg-white/70 backdrop-blur-xl border-b border-green-100 shadow-sm">
      <h1 className="text-lg font-semibold text-green-800 flex items-center gap-2">
        🌿 KrishiCare AI
      </h1>

      <div className="flex items-center gap-3">

        <select
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          className="bg-green-50 border border-green-200 rounded-lg px-3 py-1 text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Tamil</option>
          <option>Telugu</option>
          <option>Punjabi</option>
        </select>

        <button
          onClick={() => navigate("/dashboard")}
          className="text-gray-400 hover:text-red-500 text-xl transition"
        >
          ✕
        </button>
      </div>
    </div>


    {/* CROP INFO */}
    {data && image && (
  <div className="flex items-center gap-4 px-6 py-3 bg-green-100 border border-green-300">
    <img
      src={image}
      alt="crop"
      className="w-14 h-14 object-cover rounded-full shadow"
    />
        <div>
          <p className="text-xs text-gray-500">Detected Disease</p>
          <h2 className="text-green-800 font-semibold">
            {data.disease}
          </h2>
        </div>
      </div>
    )}

    {/* CHAT AREA */}
    <div className="flex-1 overflow-y-auto px-4 py-6 space-y-6">

      {messages.map((msg, i) => (
        <div key={i} className="flex flex-col gap-3 animate-fadeIn">

          {/* MESSAGE ROW */}
          <div
            className={`flex items-end gap-2 ${
              msg.role === "user" ? "justify-end" : "justify-start"
            }`}
          >

            {/* BOT AVATAR */}
            {msg.role === "assistant" && (
              <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">
                🤖
              </div>
            )}

            {/* MESSAGE BUBBLE */}
            <div
  className={`max-w-[80%] sm:max-w-[65%] break-words px-5 py-3 rounded-3xl text-sm leading-relaxed shadow-lg backdrop-blur-md transition-all duration-300 ${
    msg.role === "assistant"
      ? "bg-white/80 border border-green-100 text-gray-700"
      : "bg-gradient-to-br from-green-500 to-emerald-600 text-white shadow-green-200"
  }`}
  style={{
  borderTopLeftRadius: msg.role === "assistant" ? "8px" : "24px",
  borderTopRightRadius: msg.role === "user" ? "8px" : "24px",
  whiteSpace: "pre-line",
  lineHeight: "1.2"
}}
>
              {msg.content}
            </div>

            {/* USER */}
            {msg.role === "user" && (
              <div className="w-9 h-9 rounded-xl bg-gray-300 flex items-center justify-center text-white text-sm">
                👤
              </div>
            )}
          </div>

          {/* 🌍 TRANSLATION (side card style) */}
          {msg.role === "assistant" &&
  language !== "English" &&
  i === messages.length - 1 && (
    <div className="ml-0 sm:ml-10 max-w-[80%] sm:max-w-[65%] bg-green-50 border rounded-xl px-4 py-3 text-sm shadow-sm">

      <p className="text-xs text-gray-500 mb-1">
        🌍 {language} Translation
      </p>

      {translating ? (
        <span className="animate-pulse text-gray-500">
          Translating...
        </span>
      ) : (
        <div style={{ whiteSpace: "pre-line", lineHeight: "1.6" }}>
          {translated}
        </div>
      )}
    </div>
)}
        </div>
      ))}

      {/* TYPING INDICATOR */}
      {loading && (
        <div className="flex items-center gap-2 text-gray-500 text-sm">
          <div className="w-8 h-8 rounded-full bg-green-600 flex items-center justify-center text-white text-xs">
            🤖
          </div>
          <div className="bg-white px-4 py-2 rounded-xl shadow">
            <div className="flex gap-1">
  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce"></span>
  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-150"></span>
  <span className="w-2 h-2 bg-green-500 rounded-full animate-bounce delay-300"></span>
</div>
          </div>
        </div>
      )}

      <div ref={bottomRef} />
    </div>

    {/* INPUT AREA */}
    <div className="px-4 py-3 bg-white/70 backdrop-blur border-t border-green-100">
      <div className="flex items-center gap-3 bg-white border border-green-200 rounded-full px-4 py-2 shadow-sm">

        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask about treatment, causes..."
          className="flex-1 bg-transparent outline-none resize-none text-sm"
          rows={1}
          onKeyDown={(e) => {
            if (e.key === "Enter" && !e.shiftKey) {
              e.preventDefault();
              sendMessage();
            }
          }}
        />

        <button
          onClick={sendMessage}
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-full text-sm shadow"
        >
          ➤
        </button>
      </div>
    </div>

  </div>
);
}