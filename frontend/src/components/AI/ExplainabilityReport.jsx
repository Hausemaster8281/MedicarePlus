import React, { useState } from "react";
import { BiBarChartAlt2, BiScan, BiChevronDown, BiChevronUp } from "react-icons/bi";

const FeatureBar = ({ feature, importance, percentage, index }) => {
    const getBarColor = (pct) => {
        if (pct > 70) return "from-red-500 to-red-400";
        if (pct > 40) return "from-amber-500 to-amber-400";
        return "from-emerald-500 to-emerald-400";
    };

    return (
        <div
            className="flex items-center gap-3 group"
            style={{ animationDelay: `${index * 60}ms` }}
        >
            <span className="text-xs font-semibold text-headingColor w-[140px] md:w-[180px] text-right shrink-0 truncate" title={feature}>
                {feature}
            </span>
            <div className="flex-1 h-5 bg-gray-100 rounded-full overflow-hidden relative">
                <div
                    className={`h-full bg-gradient-to-r ${getBarColor(percentage)} rounded-full transition-all duration-700 ease-out`}
                    style={{ width: `${Math.max(percentage, 2)}%` }}
                ></div>
            </div>
            <span className="text-xs font-bold text-textColor w-12 text-right tabular-nums">
                {importance.toFixed(3)}
            </span>
        </div>
    );
};

const GradCamDisplay = ({ data }) => {
    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="text-center">
                <p className="text-sm font-bold text-headingColor mb-3 uppercase tracking-wider">Original Input</p>
                <div className="rounded-2xl overflow-hidden shadow-lg inline-block border border-gray-100">
                    <img
                        src={`data:image/png;base64,${data.original}`}
                        alt="Original scan"
                        className="w-72 h-72 md:w-80 md:h-80 object-cover"
                    />
                </div>
            </div>
            <div className="text-center">
                <p className="text-sm font-bold text-headingColor mb-3 uppercase tracking-wider">Grad-CAM Heatmap</p>
                <div className="rounded-2xl overflow-hidden shadow-lg inline-block border border-gray-100">
                    <img
                        src={`data:image/png;base64,${data.heatmap}`}
                        alt="Grad-CAM heatmap"
                        className="w-72 h-72 md:w-80 md:h-80 object-cover"
                    />
                </div>
            </div>
            <div className="md:col-span-2">
                <p className="text-xs text-textColor opacity-70 text-center leading-5">
                    The heatmap highlights regions the AI model focused on most when making its prediction.
                    <strong className="text-red-500"> Red/warm areas</strong> indicate high attention,
                    <strong className="text-blue-500"> blue/cool areas</strong> indicate low attention.
                </p>
            </div>
        </div>
    );
};

const TabularDisplay = ({ data }) => {
    // Show top 10 features max
    const topFeatures = data.slice(0, 10);

    return (
        <div className="space-y-3">
            <p className="text-sm text-textColor opacity-80 mb-4">
                Top contributing features to this prediction, ranked by model importance:
            </p>
            <div className="space-y-2">
                {topFeatures.map((item, index) => (
                    <FeatureBar
                        key={item.feature}
                        feature={item.feature}
                        importance={item.importance}
                        percentage={item.percentage}
                        index={index}
                    />
                ))}
            </div>
            {data.length > 10 && (
                <p className="text-xs text-textColor opacity-60 text-center mt-3">
                    Showing top 10 of {data.length} features
                </p>
            )}
        </div>
    );
};

const ExplainabilityReport = ({ explainability }) => {
    const [isOpen, setIsOpen] = useState(true);

    if (!explainability) return null;

    const isGradCam = explainability.type === "gradcam";
    const title = isGradCam ? "Grad-CAM Visual Explanation" : "Feature Importance Analysis";
    const Icon = isGradCam ? BiScan : BiBarChartAlt2;

    return (
        <div className="w-full mt-8 animate-fade-in">
            {/* Header / Toggle */}
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex items-center justify-between p-4 rounded-2xl bg-gradient-to-r from-indigo-50 to-purple-50 border border-indigo-100 hover:border-indigo-200 transition-all duration-200 group"
            >
                <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white text-xl shadow-md">
                        <Icon />
                    </div>
                    <div className="text-left">
                        <h4 className="text-sm font-bold text-headingColor uppercase tracking-wider">
                            AI Explainability Report
                        </h4>
                        <p className="text-xs text-textColor opacity-70">{title}</p>
                    </div>
                </div>
                <span className="text-xl text-indigo-400 group-hover:text-indigo-600 transition-colors">
                    {isOpen ? <BiChevronUp /> : <BiChevronDown />}
                </span>
            </button>

            {/* Content */}
            {isOpen && (
                <div className="mt-4 p-6 bg-white rounded-2xl border border-gray-100 shadow-sm">
                    {isGradCam ? (
                        <GradCamDisplay data={explainability.data} />
                    ) : (
                        <TabularDisplay data={explainability.data} />
                    )}
                </div>
            )}
        </div>
    );
};

export default ExplainabilityReport;
