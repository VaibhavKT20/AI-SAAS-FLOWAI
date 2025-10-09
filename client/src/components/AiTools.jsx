import { useNavigate } from "react-router-dom";
import { AiToolsData } from "../assets/assets";
import { useUser } from "@clerk/clerk-react";

const AiTools = () => {
  const navigate = useNavigate();
  const { user } = useUser();

  const handleToolClick = (tool) => {
    if (user) {
      navigate(tool.path);
    } else {
      // redirect to demo-login page and pass tool path to navigate after demo login
      navigate("/demo-login", { state: { redirectTo: tool.path } });
    }
  };

  return (
    <div className="px-4 sm:px-20 xl:px-32 my-24 text-center">
      <h2 className="text-4xl sm:text-5xl font-extrabold bg-gradient-to-r from-[#00F5FF] to-[#5044E5] bg-clip-text text-transparent drop-shadow-md">
        Explore Next-Gen AI Tools
      </h2>
      <p className="text-gray-300 max-w-2xl mx-auto mt-4 text-lg leading-relaxed">
        Unlock creativity, boost productivity, and transform your ideas into
        reality with our hand-picked suite of intelligent AI solutions.
      </p>

      <div className="flex flex-wrap mt-14 justify-center">
        {AiToolsData.map((tool, index) => (
          <div
            key={index}
            onClick={() => handleToolClick(tool)}
            className="group p-8 m-4 max-w-xs rounded-2xl 
                       bg-gradient-to-br from-[#111827] to-[#1f2937] 
                       shadow-lg border border-gray-700 
                       hover:shadow-[0_0_25px_rgba(0,245,255,0.4)] 
                       hover:-translate-y-2 hover:scale-105 
                       transition-all duration-300 cursor-pointer"
          >
            <tool.Icon
              className="w-14 h-14 p-3 text-white rounded-xl group-hover:rotate-6 transition-transform"
              style={{
                background: `linear-gradient(to bottom, ${tool.bg.from}, ${tool.bg.to})`,
              }}
            />
            <h3 className="mt-6 mb-2 text-xl font-bold text-white group-hover:text-[#00F5FF] transition-colors">
              {tool.title}
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed">
              {tool.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
};

export default AiTools;
