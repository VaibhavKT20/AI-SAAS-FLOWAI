import { useState } from "react";
import { FileText, Sparkles } from "lucide-react";
import axios from "axios";
import { useAuth } from "@clerk/clerk-react";
import toast from "react-hot-toast";
import Markdown from "react-markdown";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const ReviewResume = () => {
  const [input, setInput] = useState(null);
  const [loading, setLoading] = useState(false);
  const [content, setContent] = useState("");

  const { getToken } = useAuth();

  const onSubmitHandler = async (e) => {
    e.preventDefault();
    if (!input) return toast.error("Please select a resume!");

    try {
      setLoading(true);
      const formData = new FormData();
      formData.append("resume", input);

      const { data } = await axios.post("/api/ai/resume-review", formData, {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });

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
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-purple-400 bg-clip-text text-transparent">
            AI-Powered Resume Review
          </h1>
        </div>

        <p className="mt-2 text-sm text-slate-400">
          Upload your resume and let AI highlight strengths, weaknesses, and
          areas to improve.
        </p>

        <label className="block mt-5 text-sm font-medium text-slate-300 mb-1">
          📂 Upload Resume
        </label>
        <div className="relative w-full">
          <input
            onChange={(e) => setInput(e.target.files[0])}
            type="file"
            accept="application/pdf"
            className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
            required
          />
          <div className="flex items-center justify-between p-3 border border-slate-600 rounded-lg bg-slate-800 hover:bg-slate-700 transition-colors">
            <span className="text-slate-400 text-sm">
              {input ? input.name : "Click or drag your PDF resume"}
            </span>
            <span className="bg-cyan-400 text-slate-900 text-xs font-semibold px-3 py-1 rounded-lg shadow-sm hover:bg-cyan-300 transition-colors">
              Browse
            </span>
          </div>
        </div>
        <p className="text-xs text-slate-500 font-light mt-1">
          Only PDF resumes are supported.
        </p>

        <button
          disabled={loading}
          className="w-full flex justify-center items-center gap-2 bg-gradient-to-r from-cyan-400 to-purple-400 text-slate-900 px-4 py-3 mt-6 text-sm rounded-lg font-semibold shadow-md hover:opacity-90 transition cursor-pointer"
        >
          {loading ? (
            <span className="w-4 h-4 my-1 rounded-full border-2 border-t-transparent border-slate-900 animate-spin"></span>
          ) : (
            <FileText className="w-5" />
          )}
          {loading ? "Analyzing..." : "Review My Resume"}
        </button>
      </form>

      {/* Right Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg flex flex-col min-h-96">
        <div className="flex items-center gap-3 mb-3">
          <FileText className="w-5 h-5 text-purple-400" />
          <h1 className="text-xl font-semibold text-white">
            Your Resume Insights
          </h1>
        </div>

        {!content ? (
          <div className="flex-1 flex justify-center items-center text-center mt-10">
            <div className="text-sm flex flex-col items-center gap-5 text-slate-500">
              <FileText className="w-10 h-10" />
              <p>
                Upload your resume and hit{" "}
                <span className="text-cyan-400 font-medium">
                  “Review My Resume”
                </span>{" "}
                to see AI-powered feedback.
              </p>
            </div>
          </div>
        ) : (
          <div className="mt-4 flex-1 overflow-y-scroll text-sm text-slate-300 leading-relaxed">
            <div className="reset-tw prose prose-invert max-w-none">
              <Markdown>{content}</Markdown>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ReviewResume;
