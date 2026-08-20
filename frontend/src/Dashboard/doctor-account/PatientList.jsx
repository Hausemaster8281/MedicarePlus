import React, { useState, useEffect, useContext } from "react";
import { BASE_URL } from "../../config.js";
import { authContext } from "../../context/AuthContext.jsx";
import OnboardPatient from "./OnboardPatient.jsx";
import PatientVitals from "./PatientVitals.jsx";
import { BiPlus, BiSearch, BiUser, BiArrowBack } from "react-icons/bi";

const PatientList = () => {
  const { token } = useContext(authContext);
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");
  const [view, setView] = useState("list"); // list | onboard | vitals
  const [selectedPatient, setSelectedPatient] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchPatients = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/doctors/patients`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPatients(data.data || []);
    } catch (e) {
      console.error(e);
    }
    setLoading(false);
  };

  useEffect(() => { fetchPatients(); }, []);

  const filtered = patients.filter(p =>
    p.name?.toLowerCase().includes(search.toLowerCase()) ||
    p.email?.toLowerCase().includes(search.toLowerCase())
  );

  if (view === "onboard") {
    return (
      <div>
        <button onClick={() => { setView("list"); fetchPatients(); }} className="flex items-center gap-2 text-primaryColor font-semibold mb-6 hover:underline">
          <BiArrowBack /> Back to Patients
        </button>
        <OnboardPatient token={token} onDone={() => { setView("list"); fetchPatients(); }} />
      </div>
    );
  }

  if (view === "vitals" && selectedPatient) {
    return (
      <div>
        <button onClick={() => { setView("list"); fetchPatients(); }} className="flex items-center gap-2 text-primaryColor font-semibold mb-6 hover:underline">
          <BiArrowBack /> Back to Patients
        </button>
        <PatientVitals patient={selectedPatient} token={token} onUpdate={fetchPatients} />
      </div>
    );
  }

  return (
    <div>
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-6">
        <div>
          <h2 className="text-xl font-bold text-headingColor">Patients</h2>
          <p className="text-textColor text-sm">{patients.length} patient{patients.length !== 1 ? "s" : ""} registered</p>
        </div>
        <button
          onClick={() => setView("onboard")}
          className="btn medical-gradient text-white flex items-center gap-2 text-sm"
        >
          <BiPlus className="text-lg" /> Onboard Patient
        </button>
      </div>

      {/* Search */}
      <div className="relative mb-6">
        <BiSearch className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 text-lg" />
        <input
          type="text"
          placeholder="Search patients..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="input-field pl-11"
        />
      </div>

      {loading ? (
        <p className="text-center py-8 text-gray-400">Loading...</p>
      ) : filtered.length === 0 ? (
        <div className="text-center py-12">
          <BiUser className="text-5xl text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">No patients found</p>
        </div>
      ) : (
        <div className="space-y-3">
          {filtered.map((p) => (
            <button
              key={p.id}
              onClick={() => { setSelectedPatient(p); setView("vitals"); }}
              className="w-full p-4 bg-white border border-gray-100 rounded-xl hover:border-primaryColor hover:shadow-md transition-all duration-200 flex items-center gap-4 text-left"
            >
              <div className="w-11 h-11 bg-primaryColor text-white rounded-full flex items-center justify-center font-bold text-lg flex-shrink-0">
                {p.name?.charAt(0).toUpperCase()}
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-semibold text-headingColor truncate">{p.name}</p>
                <p className="text-sm text-textColor truncate">{p.email}</p>
              </div>
              <div className="text-right flex-shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-green-50 text-green-700 font-semibold">
                  {p.bloodType || "—"}
                </span>
                <p className="text-xs text-gray-400 mt-1 capitalize">{p.gender || "—"}</p>
              </div>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

export default PatientList;
