import { useState } from "react";
import { Image, Sparkles } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const GenerateImages = () => {
  const imageStyle = [
    "Hyper Realistic",
    "Studio Ghibli",
    "Anime Canvas",
    "Playful Cartoon",
    "Epic Fantasy",
    "3D Rendered Art",
    "Digital Oil Portrait",
    "Neon Abstract",
  ];

  const [selectedStyle, setSelectedStyle] = useState("Hyper Realistic");
  const [input, setInput] = useState("");
  const [publish, setPublish] = useState(false);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    try {
      setLoading(true);

      const prompt = `Design an artistic masterpiece of "${input}" styled as ${selectedStyle}.`;

      const { data } = await axios.post(
        "/api/ai/generate-image",
        { prompt, publish },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        setContent(data.content);
      } else {
        toast.error(data.message);
      }
    } catch (error) {
      toast.error("Something went off-canvas 🎨 Try again!");
    }

    setLoading(false);
  };

  return (
    <div className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-6 text-slate-700">
      {/* Left Column */}
      <form
        onSubmit={onSubmitHandler}
        className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white rounded-2xl border border-slate-700 shadow-lg"
      >
        <div className="flex items-center gap-3">
          <Sparkles className="w-6 text-cyan-400" />
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            Magic Image Studio
          </h1>
        </div>
        <p className="mt-2 text-sm text-slate-400">
          Transform your ideas into breathtaking visuals. Write a concept, pick
          a vibe, and let AI paint the impossible.
        </p>

        <label className="mt-6 text-sm font-semibold block">Your Vision</label>
        <textarea
          onChange={(e) => setInput(e.target.value)}
          value={input}
          rows={4}
          className="w-full p-3 mt-2 text-sm rounded-lg border border-slate-700 bg-slate-800 text-white placeholder-slate-500 focus:border-cyan-400 focus:ring-2 focus:ring-cyan-500 outline-none resize-none"
          placeholder="e.g., A dragon made of constellations soaring across a midnight sky..."
          required
        />

        <label className="mt-6 text-sm font-semibold block">Pick a Style</label>
        <div className="mt-3 flex gap-3 flex-wrap">
          {imageStyle.map((item) => (
            <span
              key={item}
              onClick={() => setSelectedStyle(item)}
              className={`cursor-pointer text-xs px-4 py-1 border rounded-full transition ${
                selectedStyle === item
                  ? "bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-900 font-semibold border-transparent shadow-md"
                  : "text-slate-400 border-slate-600 hover:border-cyan-400"
              }`}
            >
              {item}
            </span>
          ))}
        </div>

        <div className="my-6 flex items-center gap-2">
          <label className="relative cursor-pointer">
            <input
              type="checkbox"
              onChange={(e) => setPublish(e.target.checked)}
              checked={publish}
              className="sr-only peer"
            />
            <div className="w-9 h-5 bg-slate-600 rounded-full peer-checked:bg-cyan-500 transition"></div>
            <span className="absolute left-1 top-1 w-3 h-3 bg-white rounded-full transition peer-checked:translate-x-4"></span>
          </label>
          <p className="text-sm text-slate-400">
            Share this artwork with the community 🌍
          </p>
        </div>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-cyan-400 to-emerald-400 text-slate-900 font-semibold px-5 py-3 mt-6 text-sm rounded-lg shadow-md hover:opacity-90 transition cursor-pointer"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent animate-spin border-slate-900"></span>
          ) : (
            <Image className="w-5" />
          )}
          {loading ? "Crafting Art..." : "Unleash Creativity"}
        </button>
      </form>

      {/* Right Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl flex flex-col border border-slate-700 shadow-lg min-h-96">
        <div className="flex items-center gap-3">
          <Image className="w-5 h-5 text-cyan-400" />
          <h1 className="text-lg font-semibold text-white">Canvas Preview</h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center">
            <div className="text-sm flex flex-col items-center gap-4 text-slate-500 text-center">
              <Image className="w-10 h-10" />
              <p>
                Start by imagining something wild and press{" "}
                <span className="font-semibold text-cyan-400 ">
                  "Unleash Creativity"
                </span>{" "}
                ✨
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 h-full">
            <img
              src={content}
              alt="AI generated"
              className="w-full h-full object-cover rounded-lg shadow-lg border border-slate-700"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default GenerateImages;
