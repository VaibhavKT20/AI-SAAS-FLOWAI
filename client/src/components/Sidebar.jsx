import { Protect, useClerk, useUser } from "@clerk/clerk-react";
import {
  Eraser,
  Hash,
  House,
  Image,
  Scissors,
  SquarePen,
  FileText,
  Users,
  LogOut,
} from "lucide-react";
import { NavLink } from "react-router-dom";

// Navigation Items (unchanged)
const navItems = [
  { to: "/ai", label: "Control Hub", Icon: House },
  { to: "/ai/write-article", label: "AI Article Forge", Icon: SquarePen },
  { to: "/ai/blog-titles", label: "Catchy Headlines", Icon: Hash },
  { to: "/ai/generate-images", label: "Magic Image Studio", Icon: Image },
  { to: "/ai/remove-background", label: "Smart BG Remover", Icon: Eraser },
  { to: "/ai/remove-object", label: "Erase Objects", Icon: Scissors },
  { to: "/ai/review-resume", label: "Resume Booster", Icon: FileText },
  { to: "/ai/community", label: "Creator’s Lounge", Icon: Users },
];

// Fun tagline suggestions
const taglines = [
  "Crafting your next big idea 💡",
  "Unleash creativity, one click at a time ✨",
  "Your AI-powered control center 🚀",
  "Turning imagination into reality 🎨",
  "Where creators feel at home 🌎",
];

const Sidebar = ({ sidebar, setSidebar }) => {
  const { user } = useUser();
  const { signOut, openUserProfile } = useClerk();

  // Pick a random tagline for freshness
  const tagline = taglines[Math.floor(Math.random() * taglines.length)];

  return (
    <div
      className={`w-64 bg-gradient-to-b from-gray-900 via-slate-900 to-black border-r border-gray-800 shadow-2xl flex flex-col justify-between items-center max-sm:absolute top-14 bottom-0 ${
        sidebar ? "translate-x-0" : "max-sm:-translate-x-full"
      } transition-all duration-300 ease-in-out z-20`}
    >
      {/* User Profile Section */}
      <div className="my-7 w-full">
        <div className="flex flex-col items-center">
          <img
            src={user.imageUrl}
            alt="User avatar"
            className="w-16 h-16 rounded-full ring-2 ring-cyan-400 shadow-lg hover:scale-105 transition"
          />
          <h1 className="mt-2 text-center text-lg font-semibold text-white">
            {user.fullName}
          </h1>
          <p className="text-xs text-gray-400 italic">{tagline}</p>
        </div>

        {/* Navigation Items */}
        <div className="px-6 mt-6 text-sm font-medium text-gray-300 space-y-1">
          {navItems.map(({ to, label, Icon }) => (
            <NavLink
              key={to}
              to={to}
              end={to === "/ai"}
              onClick={() => setSidebar(false)}
              className={({ isActive }) =>
                `px-3.5 py-2.5 flex items-center gap-3 rounded-lg transition-all duration-300 ${
                  isActive
                    ? "bg-gradient-to-r from-cyan-500 to-blue-600 text-white shadow-md scale-[1.02]"
                    : "hover:bg-slate-800 hover:text-cyan-400"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={`w-5 h-5 transition ${
                      isActive ? "text-white" : "text-gray-400"
                    }`}
                  />
                  {label}
                </>
              )}
            </NavLink>
          ))}
        </div>
      </div>

      {/* Footer Section */}
      <div className="w-full border-t border-gray-800 p-4 px-6 flex items-center justify-between bg-gradient-to-r from-slate-900 to-gray-950">
        <div
          onClick={openUserProfile}
          className="flex gap-2 items-center cursor-pointer hover:opacity-90 transition"
        >
          <img
            src={user.imageUrl}
            alt="User avatar"
            className="w-8 h-8 rounded-full ring-2 ring-cyan-400"
          />
          <div>
            <h1 className="text-sm font-medium text-white">{user.fullName}</h1>
            <p className="text-xs text-cyan-400 font-semibold flex items-center gap-1">
              <Protect plan="premium" fallback="Explorer">
                🚀 Creator Pro
              </Protect>
            </p>
          </div>
        </div>
        <LogOut
          onClick={signOut}
          className="w-5 h-5 text-gray-400 hover:text-cyan-400 transition cursor-pointer"
        />
      </div>
    </div>
  );
};

export default Sidebar;
