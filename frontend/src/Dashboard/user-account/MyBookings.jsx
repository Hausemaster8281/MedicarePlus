import React, { useEffect, useState, useContext } from "react";
import { BASE_URL } from "../../config.js";
import { authContext } from "../../context/AuthContext.jsx";
import { BiCalendar, BiUser, BiTime } from "react-icons/bi";

const MyBookings = () => {
  const { token } = useContext(authContext);
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);

  // Booking form
  const [showForm, setShowForm] = useState(false);
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({ doctorId: "", date: "", time: "", reason: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsRes, doctorsRes] = await Promise.all([
          fetch(`${BASE_URL}/appointments/my`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${BASE_URL}/doctors/`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        const bookingsData = await bookingsRes.json();
        const doctorsData = await doctorsRes.json();
        setBookings(bookingsData.data || []);
        setDoctors(doctorsData.data || []);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetchData();
  }, [token]);

  const bookAppointment = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch(`${BASE_URL}/appointments/book`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setShowForm(false);
        setForm({ doctorId: "", date: "", time: "", reason: "" });
        // Refresh
        const r = await fetch(`${BASE_URL}/appointments/my`, { headers: { Authorization: `Bearer ${token}` } });
        const d = await r.json();
        setBookings(d.data || []);
      }
    } catch (e) { console.error(e); }
  };

  if (loading) return <p className="text-center py-8 text-gray-400">Loading...</p>;

  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <h2 className="text-xl font-bold text-headingColor">My Appointments</h2>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn medical-gradient text-white text-sm flex items-center gap-2"
        >
          <BiCalendar /> Book Appointment
        </button>
      </div>

      {showForm && (
        <form onSubmit={bookAppointment} className="bg-gray-50 rounded-xl p-5 mb-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="label-text">Select Doctor</label>
              <select
                value={form.doctorId}
                onChange={(e) => setForm({ ...form, doctorId: e.target.value })}
                className="input-field"
                required
              >
                <option value="">Choose...</option>
                {doctors.map((d) => (
                  <option key={d.id} value={d.id}>{d.name} — {d.specialization || "General"}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label-text">Date</label>
              <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Time</label>
              <input type="time" value={form.time} onChange={(e) => setForm({ ...form, time: e.target.value })} className="input-field" required />
            </div>
            <div>
              <label className="label-text">Reason</label>
              <input value={form.reason} onChange={(e) => setForm({ ...form, reason: e.target.value })} className="input-field" placeholder="General checkup" />
            </div>
          </div>
          <button type="submit" className="btn bg-green-500 text-white text-sm">Confirm Booking</button>
        </form>
      )}

      {bookings.length === 0 ? (
        <div className="text-center py-12">
          <BiCalendar className="text-5xl text-gray-300 mx-auto mb-3" />
          <p className="text-gray-400">No appointments yet</p>
          <p className="text-sm text-gray-300 mt-1">Book your first appointment above</p>
        </div>
      ) : (
        <div className="space-y-3">
          {bookings.map((b) => (
            <div key={b.id} className="p-4 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
              <div className="flex items-start justify-between">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-primaryColor text-white rounded-full flex items-center justify-center font-bold flex-shrink-0">
                    <BiUser />
                  </div>
                  <div>
                    <p className="font-semibold text-headingColor">{b.doctorName || b.user?.name}</p>
                    <p className="text-sm text-textColor">{b.reason || "General Consultation"}</p>
                    <div className="flex items-center gap-4 mt-2 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><BiCalendar /> {b.date}</span>
                      <span className="flex items-center gap-1"><BiTime /> {b.time}</span>
                    </div>
                  </div>
                </div>
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${
                  b.status === "confirmed" ? "bg-green-50 text-green-700"
                    : b.status === "completed" ? "bg-blue-50 text-blue-700"
                    : b.status === "cancelled" ? "bg-red-50 text-red-700"
                    : "bg-yellow-50 text-yellow-700"
                }`}>
                  {b.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MyBookings;
