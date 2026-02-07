import React from "react";
import { BsArrowRight } from "react-icons/bs";
import { Link } from "react-router-dom";
import { FaMicroscope, FaStethoscope, FaFlask, FaLaptopMedical, FaUserMd, FaHeartbeat, FaBrain } from "react-icons/fa";

const ServiceCard = ({ item }) => {
  const { name, desc, textColor, id, type } = item;

  const getIcon = () => {
    switch (id) {
      case "diabetes": return <FaFlask />;
      case "heart": return <FaHeartbeat />;
      case "kidney": return <FaBrain />;
      case "liver": return <FaUserMd />;
      case "breast_cancer": return <FaMicroscope />;
      case "malaria": return <FaLaptopMedical />;
      case "pneumonia": return <FaStethoscope />;
      default: return <FaStethoscope />;
    }
  };

  return (
    <div className="interactive-card group !p-0 overflow-hidden flex flex-col h-full">
      <div className="p-8 flex-grow">
        <div className="flex items-start justify-between mb-8">
          <div className="w-14 h-14 rounded-xl medical-gradient text-white flex items-center justify-center text-2xl shadow-lg shadow-primaryColor/20 group-hover:scale-110 transition-transform duration-300">
            {getIcon()}
          </div>
          <div className="text-[10px] font-black uppercase tracking-widest text-primaryColor px-3 py-1 bg-primaryColor/5 rounded-full">
            {type === "image" ? "Vision AI" : "Predictive AI"}
          </div>
        </div>

        <h3 className="text-xl font-bold font-outfit text-headingColor mb-4 group-hover:text-primaryColor transition-colors leading-tight">
          {name}
        </h3>

        <p className="text-sm text-textColor opacity-80 leading-relaxed line-clamp-3">
          {desc}
        </p>
      </div>

      <div className="px-8 pb-8 pt-2">
        <Link
          to={`/disease/${id}`}
          className="flex items-center justify-between w-full p-4 rounded-xl bg-gray-50 hover:bg-white border border-transparent hover:border-gray-100 transition-all duration-300 group/btn"
        >
          <span className="text-sm font-bold text-headingColor">Launch AI Diagnosis</span>
          <div className="w-8 h-8 rounded-full medical-gradient text-white flex items-center justify-center group-hover/btn:translate-x-1 transition-transform">
            <BsArrowRight className="text-lg" />
          </div>
        </Link>
      </div>
    </div>
  );
};

export default ServiceCard;
