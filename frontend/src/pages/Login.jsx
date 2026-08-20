import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../config";
import { toast } from "react-toastify";
import HashLoader from "react-spinners/HashLoader";
import { authContext } from "../context/AuthContext.jsx";
import { FaUserMd, FaUser, FaFlask } from "react-icons/fa";
import { BiLogIn } from "react-icons/bi";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const [selectedRole, setSelectedRole] = useState(null); // "doctor" or "patient"
  const navigate = useNavigate();
  const { dispatch } = useContext(authContext);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const fillDemo = (role) => {
    if (role === "doctor") {
      setFormData({ email: "doctor@demo.com", password: "demo123" });
    } else {
      setFormData({ email: "patient@demo.com", password: "demo123" });
    }
    setSelectedRole(role);
  };

  const submitHandler = async (event) => {
    event.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "post",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const result = await res.json();

      if (!res.ok) throw new Error(result.detail || result.message || "Login failed");

      dispatch({
        type: "LOGIN_SUCCESS",
        payload: {
          user: result.data,
          token: result.token,
          role: result.role,
        },
      });

      setLoading(false);
      toast.success(result.message);

      if (result.role === "doctor") navigate("/doctors/profile/me");
      else if (result.role === "assistant") navigate("/assistant/profile/me");
      else navigate("/users/profile/me");

    } catch (err) {
      toast.error(err.message);
      setLoading(false);
    }
  };

  return (
    <section className="min-h-screen pt-32 pb-20 flex items-center justify-center relative overflow-hidden">
      {/* Abstract Background */}
      <div className="absolute top-[-20%] right-[-10%] w-[500px] h-[500px] bg-primaryColor/10 rounded-full blur-[100px] z-[-1]"></div>
      <div className="absolute bottom-[-10%] left-[-10%] w-[400px] h-[400px] bg-medicalBlue/10 rounded-full blur-[100px] z-[-1]"></div>

      <div className="container max-w-lg">
        <div className="glass-panel p-10 transform hover:scale-[1.01] transition-transform duration-300">
          <div className="text-center mb-8">
            <div className="w-16 h-16 mx-auto medical-gradient rounded-full flex items-center justify-center text-white text-2xl mb-4 shadow-lg shadow-primaryColor/30">
              <FaFlask />
            </div>
            <h3 className="text-2xl font-bold font-outfit text-headingColor">Welcome Back</h3>
            <p className="text-textColor">Sign in to access the AI Diagnostic Dashboard</p>
          </div>

          {/* Role Selection Cards */}
          <div className="grid grid-cols-2 gap-4 mb-8">
            <button
              onClick={() => fillDemo("doctor")}
              className={`p-5 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-3 group ${
                selectedRole === "doctor"
                  ? "border-primaryColor bg-primaryColor/5 shadow-lg shadow-primaryColor/10"
                  : "border-gray-200 hover:border-primaryColor/50 hover:bg-gray-50"
              }`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                selectedRole === "doctor"
                  ? "medical-gradient text-white shadow-md"
                  : "bg-blue-50 text-primaryColor group-hover:bg-blue-100"
              }`}>
                <FaUserMd />
              </div>
              <div>
                <p className="font-bold text-headingColor text-sm">Doctor</p>
                <p className="text-xs text-textColor mt-0.5">Full AI access</p>
              </div>
            </button>

            <button
              onClick={() => fillDemo("patient")}
              className={`p-5 rounded-2xl border-2 transition-all duration-300 flex flex-col items-center gap-3 group ${
                selectedRole === "patient"
                  ? "border-green-500 bg-green-50/50 shadow-lg shadow-green-500/10"
                  : "border-gray-200 hover:border-green-400/50 hover:bg-gray-50"
              }`}
            >
              <div className={`w-14 h-14 rounded-full flex items-center justify-center text-2xl transition-all ${
                selectedRole === "patient"
                  ? "bg-green-500 text-white shadow-md"
                  : "bg-green-50 text-green-600 group-hover:bg-green-100"
              }`}>
                <FaUser />
              </div>
              <div>
                <p className="font-bold text-headingColor text-sm">Patient</p>
                <p className="text-xs text-textColor mt-0.5">View records</p>
              </div>
            </button>
          </div>

          <form onSubmit={submitHandler} className="space-y-5">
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

            <button
              type="submit"
              disabled={loading}
              className="btn w-full medical-gradient text-white text-lg hover:shadow-xl flex items-center justify-center gap-2"
            >
              {loading ? <HashLoader size={25} color="#ffffff" /> : <><BiLogIn className="text-xl" /> Login</>}
            </button>
          </form>

          <div className="mt-8 text-center">
            <p className="text-textColor text-sm">
              Don't have an account?
              <Link to="/register" className="text-primaryColor font-bold ml-1 hover:underline">
                Register
              </Link>
            </p>
          </div>

          {/* Demo credentials hint */}
          <div className="mt-6 pt-5 border-t border-gray-100">
            <p className="text-xs text-center text-gray-400 font-bold uppercase tracking-widest mb-3">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-blue-50/50 rounded-lg p-3 text-center">
                <p className="font-bold text-blue-800">Doctor</p>
                <p className="text-blue-600 mt-1">doctor@demo.com</p>
                <p className="text-blue-500">demo123</p>
              </div>
              <div className="bg-green-50/50 rounded-lg p-3 text-center">
                <p className="font-bold text-green-800">Patient</p>
                <p className="text-green-600 mt-1">patient@demo.com</p>
                <p className="text-green-500">demo123</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
