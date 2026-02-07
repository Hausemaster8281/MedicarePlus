import React, { useState } from "react";
import PredictionForm from "../../AI/PredictionForm";
import PredictionResult from "../../AI/PredictionResult";

const DiseasePage = ({ service }) => {
  const [result, setResult] = useState(null);

  const handleResult = (data) => {
    setResult(data);
    // Scroll to results
    window.scrollTo({ top: 300, behavior: "smooth" });
  };

  const resetAnalysis = () => {
    setResult(null);
  };

  return (
    <div className="section min-h-screen pt-32">
      <div className="container">

        {/* Header Section */}
        <div className="flex flex-col md:flex-row items-center gap-10 mb-16">
          <div className="flex-1 text-center md:text-left">
            <div className="medical-badge mb-4 px-4 py-2 text-sm uppercase tracking-widest font-bold">
              AI Diagnostic Suite
            </div>
            <h1 className="text-4xl md:text-6xl font-extrabold font-outfit text-headingColor mb-6">
              {service.name}
            </h1>
            <p className="text-lg text-textColor leading-relaxed max-w-2xl">
              {service.desc}
            </p>
          </div>
          <div className="w-full md:w-1/3 flex justify-center">
            <div className="w-32 h-32 md:w-48 md:h-48 rounded-full bg-medical-gradient flex items-center justify-center shadow-2xl animate-pulse">
              <span className="text-white text-6xl md:text-9xl font-bold opacity-20">AI</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">

          {/* Main Interaction Area */}
          <div className="lg:col-span-8">
            {result ? (
              <PredictionResult
                result={result}
                service={service}
                onReset={resetAnalysis}
              />
            ) : (
              <PredictionForm
                service={service}
                onResult={handleResult}
              />
            )}
          </div>

          {/* Info Sidebar */}
          <div className="lg:col-span-4 space-y-8">
            <div className="glass-card p-6 border-l-4 border-l-medicalBlue">
              <h3 className="text-xl font-bold font-outfit text-headingColor mb-4">How it works</h3>
              <ul className="space-y-4">
                <li className="flex gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full medical-gradient text-white flex items-center justify-center shrink-0">1</span>
                  <span>Provide the requested clinical parameters or upload your medical scan.</span>
                </li>
                <li className="flex gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full medical-gradient text-white flex items-center justify-center shrink-0">2</span>
                  <span>Our specialized neural network processes the data in real-time.</span>
                </li>
                <li className="flex gap-3 text-sm">
                  <span className="w-6 h-6 rounded-full medical-gradient text-white flex items-center justify-center shrink-0">3</span>
                  <span>Receive an instant probability analysis and recommended actions.</span>
                </li>
              </ul>
            </div>

            <div className="glass-card p-6 bg-primaryColor/5 border-transparent">
              <h3 className="text-xl font-bold font-outfit text-headingColor mb-4">Privacy Note</h3>
              <p className="text-sm text-textColor opacity-80 leading-6">
                Your medical data is processed locally. We do not store your private clinical records or identifying information on our public servers.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DiseasePage;
