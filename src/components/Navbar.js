import React from "react";
import { ChevronLeft, ChevronDown, Grid, User } from "lucide-react";

const Navbar = ({ setIsOpen }) => {
  return (
    <header className="bg-white shadow flex items-center justify-between px-4 py-2">
      {/* Left - Collapse Button */}
      <button
        onClick={() => setIsOpen?.((prev) => !prev)}
        className="w-10 h-10 flex items-center justify-center rounded-lg bg-gray-100 hover:bg-gray-200"
      >
        <ChevronLeft className="w-5 h-5 text-gray-600" />
      </button>

      {/* Right Section */}
      <div className="flex items-center gap-3">
        {/* Timezone */}
        <button className="bg-orange-500 text-white px-4 py-2 rounded-lg text-sm font-medium">
          Asia/Qatar
        </button>

        {/* Grid Icon */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
          <Grid className="w-5 h-5 text-gray-600" />
        </button>

        {/* User Avatar */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
          <User className="w-5 h-5 text-gray-600" />
        </button>

        {/* Dropdown */}
        <button className="w-10 h-10 flex items-center justify-center rounded-full bg-gray-100 hover:bg-gray-200">
          <ChevronDown className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </header>
  );
};

export default Navbar;
