import React, { useState } from "react";
import { services } from "../../assets/data/services.js";
import DiseasePage from "../../components/Services/Disease/DiseasePage.jsx";
import { BiDna, BiArrowBack } from "react-icons/bi";

const AIModels = () => {
  const [selectedService, setSelectedService] = useState(null);

  if (selectedService) {
    return (
      <div>
        <button
          onClick={() => setSelectedService(null)}
          className="flex items-center gap-2 text-primaryColor font-semibold mb-6 hover:underline"
        >
          <BiArrowBack /> Back to AI Models
        </button>
        <DiseasePage service={selectedService} />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-xl font-bold text-headingColor mb-2">AI Diagnostic Models</h2>
      <p className="text-textColor text-sm mb-6">Select a model to run AI-powered disease screening</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {services.map((service) => (
          <button
            key={service.id}
            onClick={() => setSelectedService(service)}
            className="p-5 bg-white border border-gray-100 rounded-2xl hover:border-primaryColor hover:shadow-lg transition-all duration-300 text-left group"
          >
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-xl medical-gradient text-white flex items-center justify-center text-xl flex-shrink-0 group-hover:scale-110 transition-transform">
                <BiDna />
              </div>
              <div>
                <h3 className="font-bold text-headingColor group-hover:text-primaryColor transition-colors">
                  {service.name}
                </h3>
                <p className="text-xs text-textColor mt-1 line-clamp-2">{service.desc}</p>
                <span className="inline-block mt-2 text-xs font-semibold px-2 py-1 rounded-full bg-blue-50 text-primaryColor">
                  {service.type === "image" ? "Image Analysis" : "Lab Values"}
                </span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
};

export default AIModels;
