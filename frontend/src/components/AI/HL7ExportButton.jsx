import React, { useState } from "react";
import { BiDownload, BiCheck, BiError } from "react-icons/bi";
import { BASE_URL } from "../../utils/api";

/**
 * HL7ExportButton — Downloads the current prediction as a FHIR R4 Bundle JSON file.
 * Appears alongside the "Perform New Analysis" button in PredictionResult.
 */
const HL7ExportButton = ({ result, service }) => {
    const [status, setStatus] = useState("idle"); // idle | loading | done | error

    const handleExport = async () => {
        setStatus("loading");
        try {
            const diseaseType = service?.endpoint
                ? service.endpoint.replace("/predict/", "")
                : "unknown";

            const response = await fetch(`${BASE_URL}/hl7/export`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({
                    disease_type: diseaseType,
                    input_data: result._inputData || {},
                    prediction_result: {
                        prediction: result.prediction,
                        confidence: result.confidence || null,
                    },
                }),
            });

            if (!response.ok) {
                throw new Error(`Export failed: ${response.statusText}`);
            }

            const data = await response.json();
            const bundle = data.bundle;

            // Download as JSON file
            const blob = new Blob([JSON.stringify(bundle, null, 2)], {
                type: "application/fhir+json",
            });
            const url = URL.createObjectURL(blob);
            const a = document.createElement("a");
            a.href = url;
            a.download = `medicareplus_${diseaseType}_fhir_bundle.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);

            setStatus("done");
            setTimeout(() => setStatus("idle"), 2500);
        } catch (err) {
            console.error("HL7 FHIR export error:", err);
            setStatus("error");
            setTimeout(() => setStatus("idle"), 3000);
        }
    };

    const iconMap = {
        idle: <BiDownload className="text-xl" />,
        loading: (
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                <circle
                    className="opacity-25"
                    cx="12" cy="12" r="10"
                    stroke="currentColor" strokeWidth="4" fill="none"
                />
                <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
            </svg>
        ),
        done: <BiCheck className="text-xl text-green-500" />,
        error: <BiError className="text-xl text-red-500" />,
    };

    const labelMap = {
        idle: "Export as HL7 FHIR",
        loading: "Exporting…",
        done: "Downloaded!",
        error: "Export Failed",
    };

    return (
        <button
            onClick={handleExport}
            disabled={status === "loading"}
            className="btn bg-gradient-to-r from-blue-50 to-indigo-50 !text-indigo-700 hover:from-blue-100 hover:to-indigo-100 hover:shadow-md flex items-center gap-2 border border-indigo-200 mt-3 transition-all duration-200"
            title="Download prediction as HL7 FHIR R4 Bundle (JSON)"
        >
            {iconMap[status]}
            {labelMap[status]}
        </button>
    );
};

export default HL7ExportButton;
