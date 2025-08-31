import { useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { ArrowRight } from "lucide-react";
import { useClerk, UserButton, useUser } from "@clerk/clerk-react";

const Navbar = () => {
  const navigate = useNavigate();
  const { user } = useUser();
  const { openSignIn } = useClerk();

  return (
    <div className="fixed top-0 z-50 w-full bg-black/90 backdrop-blur-lg border-b border-cyan-500/10 flex justify-between items-center py-4 px-6 sm:px-20 xl:px-32 shadow-[0_4px_30px_rgba(0,0,0,0.5)]">
      {/* Logo */}
      <img
        onClick={() => navigate("/")}
        src={assets.FlowAi}
        alt="FlowAI Logo"
        className="w-40 sm:w-52 md:w-60 cursor-pointer transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]"
      />

      {/* Right Side */}
      {user ? (
        <UserButton
          appearance={{
            elements: {
              userButtonAvatarBox:
                "w-10 h-10 ring-2 ring-cyan-400/60 rounded-full shadow-lg shadow-cyan-500/20",
            },
          }}
        />
      ) : (
        <button
          onClick={openSignIn}
          className="flex items-center gap-2 rounded-full text-sm font-semibold tracking-wide 
          bg-gradient-to-r from-cyan-400 via-sky-500 to-blue-600 text-white px-6 py-2.5 
          shadow-[0_0_15px_rgba(0,200,255,0.5)] hover:shadow-[0_0_25px_rgba(0,200,255,0.8)] 
          hover:scale-105 transition-all duration-300 cursor-pointer"
        >
          Get Started
          <ArrowRight className="w-4 h-4" />
        </button>
      )}
    </div>
  );
};

export default Navbar;
