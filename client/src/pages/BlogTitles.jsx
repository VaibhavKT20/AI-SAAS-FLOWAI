import { useState } from "react";
import { Hash, Sparkles } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";
import Markdown from "react-markdown";
import { useAuth } from "@clerk/clerk-react";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const BlogTitles = () => {
  const blogCategories = [
    "General",
    "Technology",
    "Business",
    "Health",
    "Lifestyle",
    "Education",
    "Travel",
    "Food",
  ];

  const [selectedCategory, setSelectedCategory] = useState("General");
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);
      const prompt = `Invent a scroll-stopping, creative blog title for the keyword "${input}" in the category "${selectedCategory}". Make it witty, professional, and irresistible to click.`;

      const { data } = await axios.post(
        "/api/ai/generate-blog-title",
        { prompt },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) setContent(data.content);
      else toast.error(data.message);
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
        className="w-full max-w-lg p-6 rounded-2xl border border-slate-700 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 shadow-lg flex flex-col gap-4"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-cyan-400" />
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Catchy Headlines
          </h1>
        </div>
        <p className="mt-2 text-sm text-slate-400">
          Transform ordinary topics into **magnetic headlines** powered by AI ✨
        </p>

        <label className="mt-6 block text-sm font-medium text-slate-300">
          🔑 Your Keyword
        </label>
        <input
          onChange={(e) => setInput(e.target.value)}
          value={input}
          type="text"
          className="w-full p-3 mt-2 outline-none text-sm rounded-lg border border-slate-600 bg-slate-800 text-slate-200 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 transition"
          placeholder="e.g. Digital Nomads, Future of AI, Mindful Eating..."
          required
        />

        <label className="mt-5 block text-sm font-medium text-slate-300">
          🎯 Choose a Category
        </label>
        <div className="mt-3 flex gap-2 flex-wrap">
          {blogCategories.map((item) => (
            <span
              onClick={() => setSelectedCategory(item)}
              className={`text-xs px-4 py-2 border rounded-full cursor-pointer transition-all ${
                selectedCategory === item
                  ? "bg-gradient-to-r from-cyan-500 to-cyan-400 text-black shadow-sm"
                  : "text-slate-400 border-slate-600 hover:bg-slate-700"
              }`}
              key={item}
            >
              {item}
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
            <Hash className="w-5" />
          )}
          {loading ? "Summoning Titles..." : "Forge Headline"}
        </button>
      </form>

      {/* Right Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg min-h-96 flex flex-col">
        <div className="flex items-center gap-3 mb-3">
          <Hash className="w-5 h-5 text-cyan-400" />
          <h1 className="text-xl font-semibold text-white">
            ✨ Headline Vault
          </h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-sm flex flex-col items-center gap-3 text-slate-500 text-center">
              <Hash className="w-10 h-10" />
              <p>
                Nothing forged yet 🔮 <br /> Feed me a keyword and watch the AI
                spin magic!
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

export default BlogTitles;
