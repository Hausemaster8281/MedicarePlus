import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../config.js";
import { toast } from "react-toastify";
import HashLoader from "react-spinners/HashLoader";
import { FaUserPlus } from "react-icons/fa";

const Signup = () => {
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    photo: null, // Placeholder for file logic
    gender: "",
    role: "patient",
  });

  const navigate = useNavigate();

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/auth/register`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const { message } = await res.json();

      if (!res.ok) throw new Error(message);

      setLoading(false);
      toast.success(message);
      navigate("/login");
    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute bottom-[-20%] left-[-10%] w-[500px] h-[500px] bg-primaryColor/10 rounded-full blur-[100px] z-[-1]"></div>

      <div className="container max-w-lg">
        <div className="glass-panel p-10 transform hover:scale-[1.01] transition-transform duration-300">
          <div className="text-center mb-10">
            <div className="w-16 h-16 mx-auto medical-gradient rounded-full flex items-center justify-center text-white text-2xl mb-4 shadow-lg shadow-primaryColor/30">
              <FaUserPlus />
            </div>
            <h3 className="text-2xl font-bold font-outfit text-headingColor">Create Account</h3>
            <p className="text-textColor">Join MedicarePlus for AI Diagnostics</p>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
            <div>
              <input
                type="text"
                placeholder="Full Name"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <input
                type="email"
                placeholder="Email Address"
                name="email"
                value={formData.email}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>
            <div>
              <input
                type="password"
                placeholder="Password"
                name="password"
                value={formData.password}
                onChange={handleInputChange}
                className="input-field"
                required
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  <option value="patient">Patient</option>
                  <option value="doctor">Doctor</option>
                </select>
              </div>
              <div>
                <select
                  name="gender"
                  value={formData.gender}
                  onChange={handleInputChange}
                  className="input-field"
                  required
                >
                  <option value="">Gender</option>
                  <option value="male">Male</option>
                  <option value="female">Female</option>
                  <option value="other">Other</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="btn w-full medical-gradient text-white text-lg hover:shadow-xl flex items-center justify-center"
            >
              {loading ? <HashLoader size={25} color="#ffffff" /> : "Sign Up"}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-textColor text-sm">
              Already have an account?
              <Link to="/login" className="text-primaryColor font-bold ml-1 hover:underline">
                Login
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Signup;
