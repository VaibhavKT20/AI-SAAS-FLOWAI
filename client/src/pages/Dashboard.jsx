import { useEffect, useState } from "react";
import { Gem, Sparkles } from "lucide-react";
import { Protect, useAuth } from "@clerk/clerk-react";
import CreationItem from "../components/CreationItem";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Dashboard = () => {
  const [creations, setCreations] = useState([]);
  const [loading, setLoading] = useState(true);
  const { getToken } = useAuth();

  const getDashboardData = async () => {
    try {
      const { data } = await axios.get("/api/user/get-user-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });

      if (data.success) setCreations(data.creations);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  useEffect(() => {
    getDashboardData();
  }, []);

  return !loading ? (
    <div className="h-full overflow-y-scroll p-6 flex items-start flex-wrap gap-6 text-slate-200">
      {/* Left Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg flex flex-col gap-6">
        <div>
          <h1 className="text-2xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent">
            👋 Welcome back, Creator!
          </h1>
          <p className="text-sm text-slate-400 mt-2">
            Your creative universe expands every day—let’s see what you’ve been
            building. 🚀
          </p>
        </div>

        <div className="flex flex-col gap-4">
          {/* Total Creations */}
          <div className="flex justify-between items-center p-4 bg-slate-900 rounded-xl border border-slate-700 shadow-md hover:shadow-cyan-500/20 transition">
            <div className="text-gray-200">
              <p className="text-sm font-medium text-cyan-300">
                ✨ Total Creations
              </p>
              <h2 className="text-3xl font-bold text-white">
                {creations.length}
              </h2>
              <p className="text-xs text-gray-400">
                Every masterpiece leaves a mark 🌌
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex justify-center items-center shadow-md">
              <Sparkles className="w-6 text-white" />
            </div>
          </div>

          {/* Active Plan */}
          <div className="flex justify-between items-center p-4 bg-slate-900 rounded-xl border border-slate-700 shadow-md hover:shadow-purple-500/20 transition">
            <div className="text-gray-200">
              <p className="text-sm font-medium text-purple-300">
                💎 Active Plan
              </p>
              <h2 className="text-2xl font-bold text-white">
                <Protect plan="premium" fallback="Explorer (Free)">
                  Premium Creator
                </Protect>
              </h2>
              <p className="text-xs text-gray-400">
                Power up your journey—exclusive tools await!
              </p>
            </div>
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-pink-500 flex justify-center items-center shadow-md">
              <Gem className="w-6 text-white" />
            </div>
          </div>
        </div>
      </div>

      {/* Right Column */}
      <div className="w-full max-w-lg p-6 bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 rounded-2xl border border-slate-700 shadow-lg min-h-96 flex flex-col">
        <h3 className="text-xl font-semibold text-white mb-4">
          🖼️ Your Latest Creations
        </h3>

        {creations.length === 0 ? (
          <div className="flex-1 flex justify-center items-center text-center text-slate-500">
            Nothing here yet... your canvas is waiting 🎨
          </div>
        ) : (
          <div className="flex flex-col gap-4 overflow-y-auto">
            {creations.map((item) => (
              <CreationItem key={item.id} item={item} />
            ))}
          </div>
        )}
      </div>
    </div>
  ) : (
    <div className="flex justify-center items-center h-full">
      <div className="w-12 h-12 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></div>
    </div>
  );
};

export default Dashboard;
