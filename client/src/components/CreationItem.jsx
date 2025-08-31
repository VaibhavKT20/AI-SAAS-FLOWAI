import { useState } from "react";
import Markdown from "react-markdown";

const CreationItem = ({ item }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      onClick={() => setExpanded(!expanded)}
      className="p-5 max-w-5xl bg-gradient-to-br from-[#0f172a] to-[#1e293b] border border-cyan-500/30 rounded-2xl shadow-md hover:shadow-cyan-500/30 transition-all cursor-pointer"
    >
      {/* Header */}
      <div className="flex justify-between items-center gap-4">
        <div>
          <h2 className="text-lg font-semibold text-cyan-400 line-clamp-1">
            {item.prompt || "✨ Untitled Creation"}
          </h2>
          <p className="text-gray-400 text-xs mt-1">
            Generated as <span className="text-cyan-300">{item.type}</span> •{" "}
            {new Date(item.created_at).toLocaleDateString("en-US", {
              weekday: "short",
              month: "short",
              day: "numeric",
              year: "numeric",
            })}
          </p>
        </div>

        <button className="bg-cyan-500/10 border border-cyan-500/40 text-cyan-300 px-4 py-1 rounded-full text-xs font-medium hover:bg-cyan-500/20 transition">
          {item.type === "image" ? "🖼️ Visual" : "📝 Text"}
        </button>
      </div>

      {/* Expanded Content */}
      {expanded && (
        <div className="mt-4">
          {item.type === "image" ? (
            <div className="flex justify-center">
              <img
                src={item.content}
                alt="Generated content"
                className="rounded-lg shadow-md shadow-cyan-900/40 border border-cyan-500/30 max-w-md"
              />
            </div>
          ) : (
            <div className="mt-3 max-h-64 overflow-y-auto text-sm leading-relaxed text-gray-300 custom-scrollbar">
              <div className="reset-tw prose prose-invert prose-p:leading-relaxed prose-a:text-cyan-400">
                <Markdown>{item.content || "_No content available_"}</Markdown>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export default CreationItem;
