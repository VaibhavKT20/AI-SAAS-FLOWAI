import { PricingTable } from "@clerk/clerk-react";

const Plan = () => {
  return (
    <div className="max-w-6xl mx-auto z-20 my-20 px-4 sm:px-6 lg:px-8">
      {/* Title Section */}
      <div className="text-center">
        <h2 className="text-cyan-400 text-3xl sm:text-4xl md:text-[42px] font-bold drop-shadow-sm leading-tight">
          Fuel Your Creativity
        </h2>

        <p className="text-gray-400 text-sm sm:text-base md:text-lg max-w-2xl mx-auto mt-4 px-2">
          Unlock the power of AI-driven content. Whether you’re just starting
          out or scaling to the next big thing, our plans grow with your
          imagination.
        </p>
      </div>

      {/* Pricing Table Section */}
      <div className="mt-12 sm:mt-16 bg-[#0f172a] rounded-2xl shadow-xl border border-gray-800 p-4 sm:p-6 md:p-8 mx-auto w-full max-w-4xl">
        <PricingTable />
      </div>
    </div>
  );
};

export default Plan;
