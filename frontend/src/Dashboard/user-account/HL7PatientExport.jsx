import React, { useState, useContext } from "react";
import { authContext } from "../../context/AuthContext.jsx";
import { toast } from "react-toastify";
import { BiDownload, BiFile } from "react-icons/bi";

const HL7PatientExport = () => {
  const { user, token } = useContext(authContext);
  const [loading, setLoading] = useState(false);

  const exportData = async () => {
    setLoading(true);
    try {
      // Build patient vitals data for FHIR export
      const vitals = user?.vitals || {};
      const inputData = {};
      
      if (vitals.bloodPressure) {
        const parts = vitals.bloodPressure.replace(/[^0-9/]/g, '').split('/');
        if (parts[0]) inputData["BloodPressure"] = parseFloat(parts[0]);
      }
      if (vitals.heartRate) inputData["HeartRate"] = parseFloat(vitals.heartRate.replace(/[^0-9.]/g, ''));
      if (vitals.temperature) inputData["Temperature"] = parseFloat(vitals.temperature.replace(/[^0-9.]/g, ''));
      if (vitals.weight) inputData["Weight"] = parseFloat(vitals.weight.replace(/[^0-9.]/g, ''));
      if (vitals.height) inputData["Height"] = parseFloat(vitals.height.replace(/[^0-9.]/g, ''));
      if (user?.bloodType) inputData["BloodType"] = user.bloodType;

      // Add age/gender
      inputData["Gender"] = user?.gender || "unknown";
      inputData["PatientName"] = user?.name || "Unknown";

      const res = await fetch("http://localhost:8000/hl7/export", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({
          disease_type: "general",
          input_data: inputData,
          prediction_result: { prediction: "Health Record Export", confidence: 1.0 },
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Export failed");

      // Download as JSON file
      const blob = new Blob([JSON.stringify(data.bundle, null, 2)], { type: "application/json" });
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `medicareplus_patient_${user?.name?.replace(/\s+/g, '_') || 'export'}_fhir.json`;
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      URL.revokeObjectURL(url);

      toast.success("FHIR Bundle downloaded!");
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-indigo-500 rounded-xl text-white flex items-center justify-center text-xl">
          <BiFile />
        </div>
        <div>
          <h2 className="text-xl font-bold text-headingColor">HL7 FHIR Export</h2>
          <p className="text-sm text-textColor">Export your health records as a FHIR R4 Bundle</p>
        </div>
      </div>

      <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-2xl p-8 text-center">
        <div className="w-20 h-20 mx-auto bg-white rounded-2xl flex items-center justify-center text-3xl text-indigo-500 shadow-lg mb-6">
          <BiDownload />
        </div>
        <h3 className="text-lg font-bold text-headingColor mb-2">Export Your Health Data</h3>
        <p className="text-sm text-textColor max-w-md mx-auto mb-6">
          Download your vitals, lab reports, and clinical data as a standardized HL7 FHIR R4 Bundle. 
          This file is compatible with hospital EHR systems (Epic, Cerner, etc.).
        </p>

        <button
          onClick={exportData}
          disabled={loading}
          className="btn medical-gradient text-white px-8 py-3 text-lg mx-auto flex items-center gap-2 hover:shadow-xl"
        >
          <BiDownload className="text-xl" />
          {loading ? "Exporting..." : "Download FHIR Bundle"}
        </button>

        <p className="text-xs text-gray-400 mt-4">
          File includes: Patient demographics, vitals, lab reports in FHIR R4 JSON format
        </p>
      </div>

      {/* Current Data Preview */}
      <div className="mt-6 bg-white border border-gray-100 rounded-xl p-5">
        <h4 className="font-semibold text-headingColor mb-3">Current Data Preview</h4>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
          {[
            { label: "Name", value: user?.name },
            { label: "Blood Type", value: user?.bloodType },
            { label: "Gender", value: user?.gender },
            { label: "Blood Pressure", value: user?.vitals?.bloodPressure },
            { label: "Heart Rate", value: user?.vitals?.heartRate },
            { label: "Temperature", value: user?.vitals?.temperature },
          ].map((item, i) => (
            <div key={i} className="bg-gray-50 rounded-lg p-3">
              <p className="text-xs text-gray-400 mb-1">{item.label}</p>
              <p className="font-semibold text-headingColor">{item.value || "—"}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default HL7PatientExport;
