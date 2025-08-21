import React from "react";
import { Link } from "react-router-dom";

const Choosevoucherstatic = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-[#0f172a]">
      <div className="bg-[#1e293b] p-8 rounded-2xl shadow-xl text-center w-full max-w-md text-gray-100">
        <h1 className="text-2xl font-bold text-blue-400 mb-6">
          Please Choose a Voucher to Pay
        </h1>

        <div className="space-y-4">
          <Link
            to="/voucher"
            className="block w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
          >
          Choose Voucher
          </Link>

        
        </div>
      </div>
    </div>
  );
};

export default Choosevoucherstatic;
