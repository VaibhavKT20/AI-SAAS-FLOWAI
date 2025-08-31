import { useAuth, useUser } from "@clerk/clerk-react";
import { useEffect, useState } from "react";
import { Heart, X, Download } from "lucide-react";
import axios from "axios";
import toast from "react-hot-toast";

axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;

const Community = () => {
  const [creations, setCreations] = useState([]);
  const { user } = useUser();
  const [loading, setLoading] = useState(false);
  const { getToken } = useAuth();
  const [modalImage, setModalImage] = useState(null);

  const fetchCreations = async () => {
    try {
      setLoading(true);
      const { data } = await axios.get("/api/user/get-published-creations", {
        headers: { Authorization: `Bearer ${await getToken()}` },
      });

      if (data.success) setCreations(data.creations);
      else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
    setLoading(false);
  };

  const imageLikeToggle = async (id) => {
    try {
      const { data } = await axios.post(
        "/api/user/toggle-like-creation",
        { id },
        { headers: { Authorization: `Bearer ${await getToken()}` } }
      );

      if (data.success) {
        toast.success(data.message);
        await fetchCreations();
      } else toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  useEffect(() => {
    if (user) fetchCreations();
  }, [user]);

  if (loading)
    return (
      <div className="flex justify-center items-center h-full">
        <span className="w-10 h-10 my-1 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></span>
      </div>
    );

  return (
    <div className="flex-1 h-full flex flex-col gap-6 p-6 bg-gradient-to-br from-slate-950 via-slate-900 to-slate-950 text-white">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-extrabold bg-gradient-to-r from-cyan-400 to-emerald-400 bg-clip-text text-transparent drop-shadow-lg">
          Creator’s Lounge
        </h1>
        <p className="text-gray-400 mt-3 max-w-2xl mx-auto text-sm sm:text-base">
          Explore breathtaking creations, ignite your imagination, and connect
          with creators shaping the future of art and content.
        </p>
      </div>

      {/* Gallery */}
      <div className="bg-gradient-to-br from-slate-900/80 to-slate-950/90 h-full w-full rounded-2xl shadow-xl border border-slate-700/60 p-5 overflow-y-scroll custom-scroll">
        {creations.length === 0 ? (
          <p className="text-center text-gray-500 text-sm py-20">
            🚀 Nothing here yet... Spark the first wave of inspiration!
          </p>
        ) : (
          <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
            {creations.map((creation, index) => (
              <div
                key={index}
                className="relative group rounded-xl overflow-hidden border border-slate-800/60 shadow-md hover:shadow-cyan-500/20 transition cursor-pointer"
                onClick={() => setModalImage(creation.content)}
              >
                {/* Image */}
                <img
                  src={creation.content}
                  alt="creation"
                  className="w-full h-64 object-cover group-hover:scale-105 transition duration-500"
                />

                {/* Overlay */}
                <div
                  className="absolute inset-0 flex flex-col justify-between p-4 
                                bg-gradient-to-b from-black/40 via-black/70 to-black/90 
                                text-white opacity-100 transition"
                >
                  {/* Prompt Text */}
                  <p className="text-sm sm:text-base font-medium leading-snug drop-shadow-lg">
                    {creation.prompt}
                  </p>

                  {/* Likes Section */}
                  <div className="flex items-center justify-end gap-2">
                    <p className="text-sm font-semibold drop-shadow-lg">
                      {creation.likes.length}
                    </p>
                    <Heart
                      onClick={(e) => {
                        e.stopPropagation(); // prevent modal open
                        imageLikeToggle(creation.id);
                      }}
                      className={`min-w-6 h-6 hover:scale-110 cursor-pointer transition ${
                        creation.likes.includes(user.id)
                          ? "fill-red-500 text-red-500 drop-shadow-md"
                          : "text-gray-300 hover:text-cyan-400"
                      }`}
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Fullscreen Modal */}
      {modalImage && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
          onClick={() => setModalImage(null)}
        >
          <div
            className="relative max-w-4xl w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={modalImage}
              alt="Preview"
              className="w-full h-auto rounded-lg shadow-2xl"
            />
            {/* Close Button */}
            <button
              className="absolute top-3 right-3 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-red-600 text-white rounded-full shadow-lg transition"
              onClick={() => setModalImage(null)}
            >
              <X className="w-6 h-6" />
            </button>

            {/* Download Button */}
            <a
              href={modalImage}
              download="creation.png"
              className="absolute top-3 left-3 w-10 h-10 flex items-center justify-center bg-black/50 hover:bg-cyan-500 text-white rounded-full shadow-lg transition"
            >
              <Download className="w-6 h-6" />
            </a>
          </div>
        </div>
      )}
    </div>
  );
};

export default Community;
