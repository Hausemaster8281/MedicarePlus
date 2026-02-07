import React, { useState, useContext } from "react";
import { Link, useNavigate } from "react-router-dom";
import { BASE_URL } from "../config";
import { toast } from "react-toastify";
import HashLoader from "react-spinners/HashLoader";
import { authContext } from "../context/AuthContext.jsx";
import { FaFlask } from "react-icons/fa";

const Login = () => {
  const [formData, setFormData] = useState({ email: "", password: "" });
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { dispatch } = useContext(authContext);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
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

      if (!res.ok) throw new Error(result.message);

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
      else if (result.role === "admin") navigate("/admin");
      else navigate("/home");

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
          <div className="text-center mb-10">
            <div className="w-16 h-16 mx-auto medical-gradient rounded-full flex items-center justify-center text-white text-2xl mb-4 shadow-lg shadow-primaryColor/30">
              <FaFlask />
            </div>
            <h3 className="text-2xl font-bold font-outfit text-headingColor">Welcome Back</h3>
            <p className="text-textColor">Sign in to access the AI Diagnostic Dashboard</p>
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
              className="btn w-full medical-gradient text-white text-lg hover:shadow-xl flex items-center justify-center"
            >
              {loading ? <HashLoader size={25} color="#ffffff" /> : "Login"}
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

          <div className="mt-8 pt-6 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400 font-bold uppercase tracking-widest">
              Demo Project Access
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Login;
