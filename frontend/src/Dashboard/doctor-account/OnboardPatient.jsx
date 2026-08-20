import React, { useState } from "react";
import { BASE_URL } from "../../config.js";
import { toast } from "react-toastify";
import { BiUserPlus } from "react-icons/bi";

const OnboardPatient = ({ token, onDone }) => {
  const [form, setForm] = useState({
    name: "", email: "", gender: "", bloodType: "", phone: "", notes: ""
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const res = await fetch(`${BASE_URL}/doctors/onboard-patient`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`
        },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed");
      toast.success(data.message);
      onDone();
    } catch (err) {
      toast.error(err.message);
    }
    setLoading(false);
  };

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 medical-gradient rounded-xl text-white flex items-center justify-center text-xl">
          <BiUserPlus />
        </div>
        <div>
          <h2 className="text-xl font-bold text-headingColor">Onboard New Patient</h2>
          <p className="text-sm text-textColor">Register a patient with their clinical data</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="label-text">Full Name *</label>
            <input name="name" value={form.name} onChange={handleChange} className="input-field" required placeholder="John Doe" />
          </div>
          <div>
            <label className="label-text">Email *</label>
            <input name="email" type="email" value={form.email} onChange={handleChange} className="input-field" required placeholder="john@email.com" />
          </div>
          <div>
            <label className="label-text">Gender</label>
            <select name="gender" value={form.gender} onChange={handleChange} className="input-field">
              <option value="">Select</option>
              <option value="male">Male</option>
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>
          <div>
            <label className="label-text">Blood Type</label>
            <select name="bloodType" value={form.bloodType} onChange={handleChange} className="input-field">
              <option value="">Select</option>
              <option value="A+">A+</option><option value="A-">A-</option>
              <option value="B+">B+</option><option value="B-">B-</option>
              <option value="O+">O+</option><option value="O-">O-</option>
              <option value="AB+">AB+</option><option value="AB-">AB-</option>
            </select>
          </div>
          <div>
            <label className="label-text">Phone</label>
            <input name="phone" value={form.phone} onChange={handleChange} className="input-field" placeholder="+1-555-0000" />
          </div>
        </div>

        <div>
          <label className="label-text">Initial Notes</label>
          <textarea name="notes" value={form.notes} onChange={handleChange} className="input-field min-h-[80px] resize-y" placeholder="Any initial observations, allergies, etc." />
        </div>

        <div className="bg-amber-50 border border-amber-200 rounded-lg p-3 text-sm text-amber-800">
          <strong>Note:</strong> Patient will be assigned default password <code className="bg-amber-100 px-1 rounded">patient123</code>. They can change it after first login.
        </div>

        <button type="submit" disabled={loading} className="btn w-full medical-gradient text-white text-lg">
          {loading ? "Onboarding..." : "Onboard Patient"}
        </button>
      </form>
    </div>
  );
};

export default OnboardPatient;
