import { PricingTable } from "@clerk/clerk-react";

const Plan = () => {
  return (
    <div className="max-w-3xl mx-auto z-20 my-28 px-6">
      <div className="text-center">
        {/* Title */}
        <h2 className="text-cyan-400 text-[42px] font-bold drop-shadow-sm">
          Fuel Your Creativity
        </h2>

        {/* Subtitle */}
        <p className="text-gray-400 max-w-xl mx-auto mt-3">
          Unlock the power of AI-driven content. Whether you’re just starting
          out or scaling to the next big thing, our plans grow with your
          imagination.
        </p>
      </div>

      {/* Pricing Table */}
      <div className="mt-16 max-sm:mx-4 bg-[#0f172a] rounded-2xl shadow-xl border border-gray-800 p-6">
        <PricingTable />
      </div>
    </div>
  );
};

export default Plan;
