import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";

const Hero = () => {
  const navigate = useNavigate();

  return (
    <div className="px-4 sm:px-20 xl:p-32 relative inline-flex flex-col w-full justify-center bg-gradient-to-b from-[#0a0a0f] via-[#11111a] to-[#0a0a0f] min-h-screen text-white">
      {/* Heading + Sub */}
      <div className="text-center mb-8">
        <h1 className="text-3xl sm:text-5xl md:text-6xl 2xl:text-7xl font-bold mx-auto leading-[1.2]">
          Power your ideas <br /> with{" "}
          <span className="text-cyan-400">AI Creativity</span>
        </h1>
        <p className="mt-5 max-w-xs sm:max-w-lg 2xl:max-w-2xl m-auto max-sm:text-sm text-gray-300 leading-relaxed">
          Unlock next-level productivity with our all-in-one AI workspace.
          Generate articles, design visuals, and supercharge your workflow —
          faster, smarter, and effortlessly.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex flex-wrap justify-center gap-4 text-sm max-sm:text-xs">
        <button
          onClick={() => navigate("/ai")}
          className="bg-cyan-400 text-black px-10 py-3 rounded-lg hover:shadow-lg hover:shadow-primary/40 hover:scale-105 active:scale-95 transition cursor-pointer font-medium"
        >
          🚀 Start Creating
        </button>
        <button className="bg-white/10 text-gray-200 px-10 py-3 rounded-lg border border-gray-700 hover:bg-white/20 hover:scale-105 active:scale-95 transition cursor-pointer font-medium">
          ▶ Watch Demo
        </button>
      </div>

      {/* Trusted Section */}
      <div className="flex items-center gap-3 mt-10 mx-auto text-gray-400 text-sm">
        <img src={assets.user_group} alt="users" className="h-7 opacity-80" />
        Trusted by <span className="text-white font-semibold">
          10,000+
        </span>{" "}
        creators worldwide
      </div>

      {/* Logos Marquee */}
      <div className="overflow-hidden mt-16 w-full flex justify-center">
        <div className="w-full max-w-5xl">
          <div className="flex gap-12 animate-marquee whitespace-nowrap opacity-70 hover:opacity-100 transition">
            <img
              src={assets.facebook}
              alt="Facebook"
              className="h-8 inline-block"
            />
            <img src={assets.slack} alt="Slack" className="h-8 inline-block" />
            <img
              src={assets.framer}
              alt="Framer"
              className="h-8 inline-block "
            />
            <img
              src={assets.netflix}
              alt="Netflix"
              className="h-8 inline-block"
            />
            <img
              src={assets.google}
              alt="Google"
              className="h-8 inline-block"
            />
            <img
              src={assets.linkedin}
              alt="LinkedIn"
              className="h-8 inline-block"
            />

            {/* Duplicate for seamless loop */}
            <img
              src={assets.facebook}
              alt="Facebook"
              className="h-8 inline-block"
            />
            <img src={assets.slack} alt="Slack" className="h-8 inline-block" />
            <img
              src={assets.framer}
              alt="Framer"
              className="h-8 inline-block"
            />
            <img
              src={assets.netflix}
              alt="Netflix"
              className="h-8 inline-block"
            />
            <img
              src={assets.google}
              alt="Google"
              className="h-8 inline-block"
            />
            <img
              src={assets.linkedin}
              alt="LinkedIn"
              className="h-8 inline-block"
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
