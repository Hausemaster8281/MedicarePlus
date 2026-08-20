import React from "react";
import { BiCheckShield, BiErrorCircle, BiRefresh } from "react-icons/bi";
import ExplainabilityReport from "./ExplainabilityReport";
import HL7ExportButton from "./HL7ExportButton";

const PredictionResult = ({ result, service, onReset }) => {
    const isHealthy = result.prediction.toLowerCase().includes("not") ||
        result.prediction.toLowerCase().includes("non-") ||
        result.prediction.toLowerCase().includes("healthy") ||
        result.prediction.toLowerCase().includes("normal") ||
        result.prediction.toLowerCase().includes("uninfected") ||
        result.prediction.toLowerCase().includes("benign");

    const confidence = result.confidence ? (result.confidence * 100).toFixed(1) : null;

    return (
        <div className="glass-panel p-10 animate-fade-in border-t-8 border-t-primaryColor">
            <div className="flex flex-col items-center text-center">
                <div className={`w-24 h-24 rounded-full flex items-center justify-center text-5xl mb-6 ${isHealthy ? "bg-green-100 text-green-500" : "bg-red-100 text-red-500"
                    }`}>
                    {isHealthy ? <BiCheckShield /> : <BiErrorCircle />}
                </div>

                <h3 className="text-3xl font-extrabold font-outfit text-headingColor mb-2">
                    {result.prediction}
                </h3>

                <p className="text-textColor max-w-lg mb-8">
                    Our AI Model has analyzed the provided data for {service.name} and generated the above diagnostic insight.
                </p>

                {confidence && (
                    <div className="w-full max-w-sm mb-10">
                        <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-bold text-headingColor uppercase tracking-wider">Analysis Confidence</span>
                            <span className="text-sm font-bold text-primaryColor">{confidence}%</span>
                        </div>
                        <div className="w-full h-3 bg-gray-100 rounded-full overflow-hidden">
                            <div
                                className="h-full medical-gradient transition-all duration-1000 ease-out"
                                style={{ width: `${confidence}%` }}
                            ></div>
                        </div>
                    </div>
                )}

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 w-full text-left mb-10">
                    <div className="p-4 bg-blue-50/50 rounded-2xl border border-blue-100">
                        <h4 className="font-bold text-blue-900 mb-1 flex items-center gap-2">
                            Medical Advice
                        </h4>
                        <p className="text-sm text-blue-800 opacity-80">
                            {isHealthy
                                ? "Routine checkups are recommended to maintain this status."
                                : "Please consult a healthcare professional for a detailed evaluation."}
                        </p>
                    </div>
                    <div className="p-4 bg-orange-50/50 rounded-2xl border border-orange-100">
                        <h4 className="font-bold text-orange-900 mb-1">Disclaimer</h4>
                        <p className="text-sm text-orange-800 opacity-80">
                            AI insights are for informational purposes and not a substitute for clinical advice.
                        </p>
                    </div>
                </div>

                {result.explainability && (
                    <ExplainabilityReport explainability={result.explainability} />
                )}

                <button
                    onClick={onReset}
                    className="btn bg-gray-100 !text-headingColor hover:bg-white hover:shadow-md flex items-center gap-2 border border-gray-200"
                >
                    <BiRefresh className="text-xl" />
                    Perform New Analysis
                </button>
                <HL7ExportButton result={result} service={service} />
            </div>
        </div>
    );
};

export default PredictionResult;
