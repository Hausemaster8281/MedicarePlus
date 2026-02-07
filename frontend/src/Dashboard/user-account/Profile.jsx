import { useEffect, useState } from "react";

import { useNavigate } from "react-router-dom";

import { BASE_URL, token } from "../../config.js";
import { toast } from "react-toastify";
import HashLoader from "react-spinners/HashLoader";
const Profile = ({ user }) => {
  const [selectedFile, setSelectedFile] = useState(null);
  const [loading, setLoading] = useState(false);

  // Inside Profile component
  const [formData, setFormData] = useState({
    name: user.name || "",
    email: user.email || "",
    password: user.password || "",
    photo: user.photo || null,
    gender: user.gender || "",
    bloodType: user.bloodType || "",
  });

  const navigate = useNavigate();

  useEffect(() => {
    setFormData({
      name: user.name,
      email: user.email,
      photo: user.photo,
      gender: user.gender,
      bloodType: user.bloodType,
    });
  }, [user]);

  const handleInputChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };
  // const handleFileInputChange = async (event) => {
  //   const file = event.target.files[0];
  //   const data = await uploadImageToCloudinary(file);

  //   setSelectedFile(data.url);
  //   setFormData((prevFormData) => ({
  //     ...prevFormData,
  //     photo: data.url || prevFormData.photo,
  //   }));
  // };
  const submitHandler = async (event) => {
    // console.log(formData);
    event.preventDefault();
    setLoading(true);

    try {
      const res = await fetch(`${BASE_URL}/users/${user._id}`, {
        method: "put",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(formData),
      });
      const { message } = await res.json();
      if (!res.ok) {
        throw new Error(message);
      }

      setLoading(false);
      toast.success(message);
      navigate("/users/profile/me");
    } catch (err) {
      setLoading(false);
      if (err.name === 'TypeError' && err.message.includes('fetch')) {
        toast.error("Unable to connect to server. Please check if the backend is running.");
      } else {
        toast.error(err.message);
      }
    }
  };

  return (
    <div className="mt-6">
      <h3 className="text-[20px] leading-[30px] text-headingColor font-bold mb-6">
        Profile Information
      </h3>
      <form onSubmit={submitHandler}>
        <div className="mb-5">
          <label className="text-headingColor font-semibold text-[16px] leading-7 mb-2 block">
            Full Name
          </label>
          <input
            type="text"
            placeholder="Full Name"
            name="name"
            value={formData.name}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-solid border-[#0066ff61] rounded-lg focus:outline-none focus:border-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor"
            required
          />
        </div>
        <div className="mb-5">
          <label className="text-headingColor font-semibold text-[16px] leading-7 mb-2 block">
            Email Address
          </label>
          <input
            type="email"
            placeholder="Enter Your Email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-solid border-gray-300 rounded-lg bg-gray-100 text-[16px] leading-7 text-headingColor placeholder:text-textColor cursor-not-allowed"
            aria-readonly
            readOnly
          />
        </div>
        <div className="mb-5">
          <label className="text-headingColor font-semibold text-[16px] leading-7 mb-2 block">
            Password
          </label>
          <input
            type="password"
            placeholder="Password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-solid border-[#0066ff61] rounded-lg focus:outline-none focus:border-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor"
          />
        </div>

        <div className="mb-5">
          <label className="text-headingColor font-semibold text-[16px] leading-7 mb-2 block">
            Blood Type
          </label>
          <input
            type="text"
            placeholder="Blood Type (e.g., A+, B-, O+)"
            name="bloodType"
            value={formData.bloodType}
            onChange={handleInputChange}
            className="w-full px-4 py-3 border border-solid border-[#0066ff61] rounded-lg focus:outline-none focus:border-primaryColor text-[16px] leading-7 text-headingColor placeholder:text-textColor"
            required
          />
        </div>

        <div className="mb-5">
          <label className="text-headingColor font-semibold text-[16px] leading-7 mb-2 block">
            Gender
          </label>
          <select
            name="gender"
            className="w-full px-4 py-3 border border-solid border-[#0066ff61] rounded-lg focus:outline-none focus:border-primaryColor text-[16px] leading-7 text-headingColor"
            value={formData.gender}
            onChange={handleInputChange}
          >
            <option value="select">Select Gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
            <option value="other">Other</option>
          </select>
        </div>

        <div className="mt-7">
          <button
            disabled={loading && true}
            type="submit"
            className="w-full bg-primaryColor text-white text-[18px] leading-[30px] rounded-lg px-4 py-4 hover:bg-blue-700 transition-colors disabled:opacity-50"
          >
            {loading ? <HashLoader size={35} color="#ffffff" /> : "Update Profile"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default Profile;
