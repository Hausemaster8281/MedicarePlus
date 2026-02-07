import React from "react";
import { BiMenu } from "react-icons/bi";
import { useContext } from "react";
import { authContext } from "../../context/AuthContext";
import { useNavigate } from "react-router-dom";

const Tabs = ({ tab, setTab }) => {
  const { dispatch } = useContext(authContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" }, navigate("/"));
  };
  
  return (
    <div>
      <span className="lg:hidden">
        <BiMenu className="w-6 h-6 cursor-pointer" />
      </span>
      <div className="hidden lg:flex flex-col p-6 bg-white shadow-lg items-center h-max rounded-lg">
        <div className="w-full space-y-2">
          <button
            onClick={() => setTab("overview")}
            className={`${
              tab === "overview"
                ? "bg-primaryColor text-white shadow-md"
                : "bg-transparent text-headingColor hover:bg-gray-50"
            } w-full py-3 px-4 rounded-lg font-semibold text-left transition-all duration-300`}
          >
            Overview
          </button>

          <button
            onClick={() => setTab("appointments")}
            className={`${
              tab === "appointments"
                ? "bg-primaryColor text-white shadow-md"
                : "bg-transparent text-headingColor hover:bg-gray-50"
            } w-full py-3 px-4 rounded-lg font-semibold text-left transition-all duration-300`}
          >
            Appointments
          </button>

          <button
            onClick={() => setTab("settings")}
            className={`${
              tab === "settings"
                ? "bg-primaryColor text-white shadow-md"
                : "bg-transparent text-headingColor hover:bg-gray-50"
            } w-full py-3 px-4 rounded-lg font-semibold text-left transition-all duration-300`}
          >
            Profile Settings
          </button>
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
