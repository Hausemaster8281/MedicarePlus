import React, { useState } from "react";
import { BASE_URL } from "../../config.js";
import { toast } from "react-toastify";
import { BiEdit, BiPlus, BiBody, BiTestTube } from "react-icons/bi";

const PatientVitals = ({ patient, token, onUpdate }) => {
  const [vitals, setVitals] = useState({
    height: patient.vitals?.height || "",
    weight: patient.vitals?.weight || "",
    bloodPressure: patient.vitals?.bloodPressure || "",
    heartRate: patient.vitals?.heartRate || "",
    temperature: patient.vitals?.temperature || "",
    notes: patient.vitals?.notes || "",
    bloodType: patient.bloodType || "",
  });
  const [saving, setSaving] = useState(false);

  // Lab report form
  const [showLabForm, setShowLabForm] = useState(false);
  const [labForm, setLabForm] = useState({ testName: "", date: "", results: "" });

  const handleVitalChange = (e) => {
    setVitals({ ...vitals, [e.target.name]: e.target.value });
  };

  const saveVitals = async () => {
    setSaving(true);
    try {
      const res = await fetch(`${BASE_URL}/doctors/patients/${patient.id}/vitals`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(vitals),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed");
      toast.success("Vitals updated successfully");
      onUpdate();
    } catch (err) { toast.error(err.message); }
    setSaving(false);
  };

  const addLabReport = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BASE_URL}/doctors/patients/${patient.id}/lab-reports`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(labForm),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed");
      toast.success("Lab report added");
      setLabForm({ testName: "", date: "", results: "" });
      setShowLabForm(false);
      onUpdate();
    } catch (err) { toast.error(err.message); }
  };

  return (
    <div>
      {/* Patient header */}
      <div className="flex items-center gap-4 mb-6 p-5 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl">
        <div className="w-14 h-14 bg-primaryColor text-white rounded-full flex items-center justify-center text-2xl font-bold">
          {patient.name?.charAt(0).toUpperCase()}
        </div>
        <div>
          <h2 className="text-xl font-bold text-headingColor">{patient.name}</h2>
          <p className="text-sm text-textColor">{patient.email} • {patient.gender || "—"} • Blood: {patient.bloodType || "—"}</p>
        </div>
      </div>

      {/* Vitals form */}
      <div className="mb-8">
        <h3 className="flex items-center gap-2 text-lg font-bold text-headingColor mb-4">
          <BiBody className="text-primaryColor" /> Vitals
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
          {[
            { name: "height", label: "Height", placeholder: "175 cm" },
            { name: "weight", label: "Weight", placeholder: "78 kg" },
            { name: "bloodPressure", label: "Blood Pressure", placeholder: "120/80 mmHg" },
            { name: "heartRate", label: "Heart Rate", placeholder: "72 bpm" },
            { name: "temperature", label: "Temperature", placeholder: "98.6°F" },
            { name: "bloodType", label: "Blood Type", placeholder: "O+" },
          ].map((f) => (
            <div key={f.name}>
              <label className="label-text">{f.label}</label>
              <input name={f.name} value={vitals[f.name]} onChange={handleVitalChange} className="input-field" placeholder={f.placeholder} />
            </div>
          ))}
        </div>
        <label className="label-text">Clinical Notes</label>
        <textarea name="notes" value={vitals.notes} onChange={handleVitalChange} className="input-field min-h-[60px] resize-y mb-4" />
        <button onClick={saveVitals} disabled={saving} className="btn medical-gradient text-white flex items-center gap-2">
          <BiEdit /> {saving ? "Saving..." : "Update Vitals"}
        </button>
      </div>

      {/* Lab Reports */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="flex items-center gap-2 text-lg font-bold text-headingColor">
            <BiTestTube className="text-primaryColor" /> Lab Reports
          </h3>
          <button onClick={() => setShowLabForm(!showLabForm)} className="text-sm text-primaryColor font-semibold flex items-center gap-1 hover:underline">
            <BiPlus /> Add Report
          </button>
        </div>

        {showLabForm && (
          <form onSubmit={addLabReport} className="bg-gray-50 p-4 rounded-xl mb-4 space-y-3">
            <div className="grid grid-cols-2 gap-3">
              <input name="testName" value={labForm.testName} onChange={(e) => setLabForm({...labForm, testName: e.target.value})} className="input-field" placeholder="Test Name" required />
              <input type="date" name="date" value={labForm.date} onChange={(e) => setLabForm({...labForm, date: e.target.value})} className="input-field" required />
            </div>
            <textarea name="results" value={labForm.results} onChange={(e) => setLabForm({...labForm, results: e.target.value})} className="input-field" placeholder="Results summary..." required />
            <button type="submit" className="btn bg-green-500 text-white text-sm">Add Report</button>
          </form>
        )}

        {patient.labReports?.length > 0 ? (
          <div className="space-y-3">
            {patient.labReports.map((r) => (
              <div key={r.id} className="p-4 bg-white border border-gray-100 rounded-xl">
                <div className="flex justify-between items-start mb-2">
                  <span className="font-semibold text-headingColor">{r.testName}</span>
                  <span className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700">{r.status}</span>
                </div>
                <p className="text-sm text-textColor">{r.results}</p>
                <p className="text-xs text-gray-400 mt-2">{r.date}</p>
              </div>
            ))}
          </div>
        ) : (
          <p className="text-center py-6 text-gray-400 text-sm">No lab reports yet</p>
        )}
      </div>
    </div>
  );
};

export default PatientVitals;
