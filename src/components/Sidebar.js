import React, { useState } from "react";
import { Home, BarChart2, Users, Activity, Briefcase, FileText, Settings } from "lucide-react";

const Sidebar = ({ isOpen, setIsOpen }) => {
  const [selected, setSelected] = useState("Welcome");

  const menuItems = [
    { name: "Welcome", icon: Home },
    { name: "Dashboard", icon: BarChart2 },
    { name: "Contact", icon: Users },
    { name: "Activity", icon: Activity },
    { name: "Company", icon: Briefcase },
    { name: "Reports", icon: FileText },
    { name: "Settings", icon: Settings },
  ];

  return (
    <div
      className={`bg-white shadow-lg transition-all duration-300 ${
        isOpen ? "w-64" : "w-16"
      }`}
    >
      <div className="flex items-center justify-between p-4">
        <h1 className={`font-bold text-xl text-blue-600 ${!isOpen && "hidden"}`}>
          EA2Z
        </h1>
      </div>

      <nav className="mt-4">
        {menuItems.map((item, index) => {
          const Icon = item.icon;
          const isActive = selected === item.name;

          return (
            <div
              key={index}
              onClick={() => setSelected(item.name)}
              className={`flex items-center gap-3 p-3 cursor-pointer rounded-md
                ${isActive ? "text-[#2E2EFF] bg-gray-100 font-medium" : "text-gray-600 hover:bg-gray-100"}
              `}
            >
              <Icon size={20} color={isActive ? "#2E2EFF" : "#4B5563"} />
              <span className={`${!isOpen && "hidden"}`}>{item.name}</span>
            </div>
          );
        })}
      </nav>
    </div>
  );
};

export default Sidebar;
