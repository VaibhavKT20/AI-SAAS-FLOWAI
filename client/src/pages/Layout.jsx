import { Outlet, useNavigate, useLocation } from "react-router-dom";
import { assets } from "../assets/assets";
import { Menu, X } from "lucide-react";
import { useState, useEffect } from "react";
import Sidebar from "../components/Sidebar";
import { SignIn, useUser, useSignIn } from "@clerk/clerk-react";

const Layout = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const redirectTo = location.state?.redirectTo || "/";

  const [sidebar, setSidebar] = useState(false);
  const { user } = useUser();
  const { isLoaded, signIn, setActive } = useSignIn();
  const [loading, setLoading] = useState(false);
  const [postLoginRedirect, setPostLoginRedirect] = useState(null);

  useEffect(() => {
    if (user && postLoginRedirect) {
      navigate(postLoginRedirect, { replace: true });
      setPostLoginRedirect(null);
    }
  }, [user, postLoginRedirect, navigate]);

  const handleDemoLogin = async () => {
    if (!isLoaded) return;
    setLoading(true);

    try {
      const result = await signIn.create({
        identifier: "loremipsum@gmail.com",
        password: "ipsumlorem@00",
      });

      if (result.status === "complete") {
        await setActive({ session: result.createdSessionId });
        setPostLoginRedirect(redirectTo);
      } else {
        alert("Further verification required to complete login.");
      }
    } catch (err) {
      console.error("Demo login failed:", err.errors || err);
      alert("Demo login failed. Please verify demo credentials in Clerk.");
    } finally {
      setLoading(false);
    }
  };

  return user ? (
    // Authenticated Layout
    <div className="flex flex-col h-screen">
      {/* Top Navigation */}
      <nav className="w-full flex items-center justify-between px-6 sm:px-10 py-4 border-b border-gray-700 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 shadow-md">
        <img
          src={assets.FlowAi}
          alt="FlowAI Logo"
          onClick={() => navigate("/")}
          className="w-36 sm:w-44 md:w-52 cursor-pointer transition-transform duration-300 hover:scale-105"
        />
        {sidebar ? (
          <X
            onClick={() => setSidebar(false)}
            className="w-7 h-7 text-gray-300 sm:hidden cursor-pointer"
          />
        ) : (
          <Menu
            onClick={() => setSidebar(true)}
            className="w-7 h-7 text-gray-300 sm:hidden cursor-pointer"
          />
        )}
      </nav>

      <div className="flex-1 flex h-[calc(100vh-64px)] overflow-hidden">
        <Sidebar sidebar={sidebar} setSidebar={setSidebar} />
        <div className="flex-1 overflow-y-auto p-6 bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800">
          <Outlet />
        </div>
      </div>
    </div>
  ) : (
    // SignIn Page + Demo Login
    <div className="flex flex-col items-center justify-center min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-800 px-4">
      <div className="max-w-md w-full text-center space-y-4">
        <h1 className="text-3xl sm:text-4xl font-bold text-gray-100">
          Welcome to <span className="text-cyan-400">FlowAI</span>
        </h1>
        <p className="text-gray-400 text-base sm:text-lg">
          Sign in to access your creative workspace.
        </p>

        <div className="bg-gray-900 border border-gray-700 shadow-lg rounded-xl p-6 space-y-4">
          <SignIn />

          <div className="mt-4 text-center">
            <p className="text-sm text-gray-400 mb-2">
              Or use the demo account:
            </p>
            <div className="text-xs text-gray-300 space-y-1 mb-4">
              <p>
                Email:{" "}
                <span className="text-cyan-400">loremipsum@gmail.com</span>
              </p>
              <p>
                Password: <span className="text-cyan-400">ipsumlorem@00</span>
              </p>
            </div>

            <button
              onClick={handleDemoLogin}
              disabled={loading}
              className={`w-full py-2.5 text-sm font-medium rounded-lg transition-all cursor-pointer ${
                loading
                  ? "bg-gray-700 cursor-not-allowed text-gray-400"
                  : "bg-cyan-500 hover:bg-cyan-400 text-white"
              }`}
            >
              {loading ? "Signing in..." : "Login as Demo User"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Layout;
