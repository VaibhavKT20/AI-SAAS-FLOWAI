import { Outlet, useNavigate } from "react-router-dom";
import { assets } from "../assets/assets";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser } from "@clerk/clerk-react";

const Layout = () => {
  const navigate = useNavigate();
  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();

  return user ? (
    <div className="flex flex-col items-start justify-start h-screen">
      {/* Top Navigation */}
      <nav className="w-full px-6 sm:px-10 min-h-16 flex items-center justify-between border-b border-gray-800 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-md">
        {/* Logo */}
        <img
          onClick={() => navigate("/")}
          src={assets.FlowAi}
          alt="FlowAI Logo"
          className="w-40 sm:w-52 md:w-60 cursor-pointer transition-transform duration-300 hover:scale-110 hover:drop-shadow-[0_0_12px_rgba(34,211,238,0.7)]"
        />

        {/* Toggle Button (Mobile) */}
        {sidebar ? (
          <X
            onClick={() => setSidebar(false)}
            className="w-7 h-7 text-gray-300 sm:hidden cursor-pointer hover:text-cyan-400 transition-colors"
          />
        ) : (
          <Menu
            onClick={() => setSidebar(true)}
            className="w-7 h-7 text-gray-300 sm:hidden cursor-pointer hover:text-cyan-400 transition-colors"
          />
        )}
      </nav>

      {/* Main Layout */}
      <div className="flex-1 w-full flex h-[calc(100vh-64px)] overflow-hidden">
        {/* Sidebar */}
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />

        {/* Main Content Area */}
        <div className="flex-1 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 text-gray-100 p-4 sm:p-6 overflow-y-auto">
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    // SignIn Page
    <div className="flex items-center justify-center h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800">
      <div className="text-center">
        <h1 className="text-2xl font-semibold text-gray-100 mb-4">
          Welcome to <span className="text-cyan-400">FlowAI</span> 🚀
        </h1>
        <p className="text-gray-400 mb-6">
          Sign in to unlock your creative workspace with FlowAI.
        </p>
        <div className="bg-gray-900 shadow-lg rounded-xl p-6 border border-gray-700">
          <SignIn />
        </div>
      </div>
    </div>
  );
};

export default Layout;
