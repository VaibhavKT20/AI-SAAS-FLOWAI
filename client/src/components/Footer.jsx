import { assets } from "../assets/assets";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="px-6 md:px-16 lg:px-24 xl:px-32 pt-12 w-full text-gray-400 bg-[#0a0f1c] mt-20 border-t border-gray-800">
      {/* Top Section */}
      <div className="flex flex-col md:flex-row justify-between w-full gap-10 border-b border-gray-700 pb-10">
        {/* Brand Info */}
        <div className="md:max-w-sm">
          <img
            className="h-10 cursor-pointer"
            src={assets.FlowAi}
            alt="FlowAI Logo"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          />

          <p className="mt-6 text-sm leading-relaxed">
            <span className="text-cyan-400 font-medium">FlowAI</span> is your
            creative partner in the AI era. From writing smarter to designing
            faster, we empower creators with tools that amplify imagination and
            bring ideas to life — effortlessly.
          </p>

          {/* Demo Credentials */}
          <div className="mt-4 bg-slate-800/50 p-3 rounded border border-gray-700">
            <h3 className="text-sm font-semibold text-gray-200 mb-1">
              Demo Account
            </h3>
            <p className="text-xs text-gray-400">
              Email: <span className="text-cyan-400">loremipsum@gmail.com</span>
            </p>
            <p className="text-xs text-gray-400">
              Password: <span className="text-cyan-400">ipsumlorem@00</span>
            </p>
          </div>
        </div>

        {/* Links & Newsletter */}
        <div className="flex-1 flex flex-col md:flex-row items-start md:justify-end gap-16">
          {/* Company Links */}
          <div>
            <h2 className="font-semibold mb-5 text-gray-200 text-lg">
              Explore
            </h2>
            <ul className="text-sm space-y-3">
              <li>
                <a href="#" className="hover:text-cyan-400 transition">
                  Home
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition">
                  Features
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition">
                  Pricing
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-cyan-400 transition">
                  Contact
                </a>
              </li>
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h2 className="font-semibold text-gray-200 mb-5 text-lg">
              Stay Inspired
            </h2>
            <p className="text-sm mb-4">
              Join our community of creators and get AI tips, fresh ideas, and
              exclusive updates — straight to your inbox.
            </p>
            <div className="flex items-center gap-2 pt-2">
              <input
                className="bg-[#111827] border border-gray-700 placeholder-gray-500 focus:ring-2 ring-cyan-400 outline-none w-full max-w-64 h-10 rounded px-3 text-sm"
                type="email"
                placeholder="Enter your email"
              />
              <button className="bg-cyan-400 hover:bg-cyan-500 w-28 h-10 text-black font-medium rounded transition cursor-pointer">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Section */}
      <p className="pt-6 text-center text-xs md:text-sm pb-5 text-gray-500">
        © {currentYear}{" "}
        <a
          target="_blank"
          href="https://github.com/VaibhavKT20/AI-SAAS-FLOWAI"
          className="text-cyan-400 hover:underline"
        >
          FlowAI
        </a>
        . Crafted with ❤️ for creators worldwide.
      </p>
    </footer>
  );
};

export default Footer;
