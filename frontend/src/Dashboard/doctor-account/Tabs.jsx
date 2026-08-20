import React from "react";
import { BiMenu, BiDna, BiGroup, BiListCheck } from "react-icons/bi";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Tabs = ({ tab, setTab }) => {
  const { dispatch } = useContext(authContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
    navigate("/");
  };

  const tabItems = [
    { key: "overview", label: "Overview", icon: null },
    { key: "ai-models", label: "AI Diagnostics", icon: <BiDna className="text-lg" /> },
    { key: "patients", label: "Patients", icon: <BiGroup className="text-lg" /> },
    { key: "appointments", label: "Appointments", icon: null },
    { key: "tasks", label: "Tasks", icon: <BiListCheck className="text-lg" /> },
    { key: "settings", label: "Profile Settings", icon: null },
  ];
  
  return (
    <div>
      <span className="lg:hidden">
        <BiMenu className="w-6 h-6 cursor-pointer" />
      </span>
      <div className="hidden lg:flex flex-col p-6 bg-white shadow-lg items-center h-max rounded-lg">
        <div className="w-full space-y-2">
          {tabItems.map((item) => (
            <button
              key={item.key}
              onClick={() => setTab(item.key)}
              className={`${
                tab === item.key
                  ? "bg-primaryColor text-white shadow-md"
                  : "bg-transparent text-headingColor hover:bg-gray-50"
              } w-full py-3 px-4 rounded-lg font-semibold text-left transition-all duration-300 flex items-center gap-2`}
            >
              {item.icon}
              {item.label}
            </button>
          ))}
        </div>

        <div className="mt-16 w-full space-y-3">
          <button
            onClick={handleLogout}
            className="w-full bg-gray-800 hover:bg-gray-900 p-3 text-[16px] leading-7 rounded-lg text-white transition-colors duration-300"
          >
            Logout
          </button>
          <button className="w-full bg-red-600 hover:bg-red-700 p-3 text-[16px] leading-7 rounded-lg text-white transition-colors duration-300">
            Delete Account
          </button>
        </div>
      </div>
    </div>
  );
};

export default Tabs;
