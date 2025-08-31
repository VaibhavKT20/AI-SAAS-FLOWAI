import { Edit, Sparkles } from "lucide-react";
import { useState } from "react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const WriteArticle = () => {
  const articleLength = [
    { length: 800, text: "Quick Read (500-800 words)" },
    { length: 1200, text: "In-Depth (800-1200 words)" },
    { length: 1600, text: "Deep Dive (1200+ words)" },
  ];

  const [selectedLength, setSelectedLength] = useState(articleLength[0]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Create a professional, engaging article on: ${input}. Format it for ${selectedLength.text}.`;

      const { data } = await axios.post(
        "/api/ai/generate-article",
        { prompt, length: selectedLength.length },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) setContent(data.content);
      else toast.error(data.message || "Something went wrong!");
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-6 text-slate-200">
      {/* Left Column */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg flex flex-col gap-4"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-cyan-400" />
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            AI Article Forge
          </h1>
        </div>
        <p className="text-sm text-slate-400 mt-2">
          What do you want to write about? Let AI spin your ideas into a
          masterpiece.
        </p>

        <label className="mt-5 text-sm font-medium text-slate-300">
          🖊️ Topic
        </label>
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          placeholder="e.g. How AI is reshaping creative industries..."
          className="w-full p-3 mt-2 bg-slate-800 text-slate-200 border border-slate-600 rounded-lg text-sm focus:ring-2 focus:ring-cyan-500 outline-none"
          required
        />

        <label className="mt-5 text-sm font-medium text-slate-300">
          📏 Select Length
        </label>
        <div className="mt-3 flex gap-3 flex-wrap">
          {articleLength.map((item, index) => (
            <span
              key={index}
              onClick={() => setSelectedLength(item)}
              className={`cursor-pointer text-xs px-4 py-1 rounded-full border transition-all ${
                selectedLength.text === item.text
                  ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-900 shadow-md border-transparent"
                  : "text-slate-400 border-slate-600 hover:border-cyan-400 hover:text-cyan-400"
              }`}
            >
              {item.text}
            </span>
          ))}
        </div>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-900 px-4 py-3 mt-6 text-sm rounded-lg font-semibold shadow-md hover:opacity-90 transition cursor-pointer"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent border-slate-900 animate-spin"></span>
          ) : (
            <Edit className="w-5" />
          )}
          {loading ? "Crafting your masterpiece..." : "Generate Article"}
        </button>
      </form>

      {/* Right Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg min-h-96 flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <Edit className="w-5 h-5 text-cyan-400" />
          <h1 className="text-xl font-semibold text-white">📝 Your Draft</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-sm flex flex-col items-center gap-3 text-slate-500 text-center">
              <Edit className="w-10 h-10" />
              <p>
                Start by adding a topic and let the AI spin words into ideas ✨
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-3 h-full overflow-y-auto text-sm text-slate-300 leading-relaxed">
            <Markdown>{content}</Markdown>
          </div>
        )}
      </div>
    </div>
  );
};

export default WriteArticle;
