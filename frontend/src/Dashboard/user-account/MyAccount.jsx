import React, { useContext, useState } from "react";

import { authContext } from "./../../context/AuthContext.jsx";

import MyBookings from "./MyBookings.jsx";
import Profile from "./Profile.jsx";

import useGetProfile from "../../hooks/useFetchData.jsx";
import { BASE_URL } from "../../config.js";
import Loading from "../../components/Loader/Loading.jsx";
import Error from "../../components/Error/Error.jsx";

const MyAccount = () => {
  const { dispatch } = useContext(authContext);
  const [tab, setTab] = useState("bookings");

  const {
    data: userData,
    loading,
    error,
  } = useGetProfile(`${BASE_URL}/users/profile/me`);
  // console.log(userData, " :userData");

  const handleLogout = () => {
    dispatch({ type: "LOGOUT" });
  };

  return (
    <section className="pt-20 pb-10">
      <div className="max-w-[1170px] px-5 mx-auto">
        {loading && !error && <Loading />}
        {error && !loading && <Error errMessage={error} />}
        {!loading && !error && (
          <div className="grid md:grid-cols-3 gap-10">
            <div className="pb-[50px] px-[30px] rounded-md bg-white shadow-lg">
              <div className="flex items-center justify-center">
                <figure className="w-[100px] h-[100px] rounded-full border-2 border-solid border-primaryColor">
                  <img
                    src={userData.photo}
                    alt=""
                    className="w-full h-full rounded-full object-cover"
                  />
                </figure>
              </div>

              <div className="text-center mt-4">
                <h3 className="text-[18px] leading-[30px] text-headingColor font-bold">
                  {userData.name}
                </h3>
                <p className="text-textColor text-[15px] leading-6 font-medium mt-2">
                  {userData.email}
                </p>
                <div className="mt-3 p-3 bg-gray-50 rounded-lg">
                  <p className="text-textColor text-[15px] leading-6 font-medium">
                    Blood Type:{" "}
                    <span className="ml-2 text-primaryColor text-[16px] font-bold leading-8">
                      {userData.bloodType || "Not specified"}
                    </span>
                  </p>
                </div>
              </div>

              <div className="mt-[50px] md:mt-[100px]">
                <button
                  onClick={handleLogout}
                  className="w-full bg-[#181A1E] p-3 text-[16px] leading-7 rounded-md text-white hover:bg-gray-800 transition-colors"
                >
                  Logout
                </button>
                <button className="mt-4 w-full bg-red-600 p-3 text-[16px] leading-7 rounded-md text-white hover:bg-red-700 transition-colors">
                  Delete Account
                </button>
              </div>
            </div>

            <div className="md:col-span-2 md:px-[30px]">
              <div className="mb-6">
                <button
                  onClick={() => setTab("bookings")}
                  className={`${
                    tab === "bookings"
                      ? "bg-primaryColor text-white font-normal"
                      : "bg-white text-headingColor hover:bg-gray-50"
                  } py-2 mr-5 px-5 rounded-md font-semibold text-[16px] leading-7 border border-solid border-primaryColor transition-colors`}
                >
                  My Bookings
                </button>
                <button
                  onClick={() => setTab("settings")}
                  className={`${
                    tab === "settings"
                      ? "bg-primaryColor text-white font-normal"
                      : "bg-white text-headingColor hover:bg-gray-50"
                  } py-2 px-5 rounded-md font-semibold text-[16px] leading-7 border border-solid border-primaryColor transition-colors`}
                >
                  Profile Settings
                </button>
              </div>
              <div className="bg-white rounded-lg shadow-lg p-6">
                {tab === "bookings" && <MyBookings />}
                {tab === "settings" && <Profile user={userData} />}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default MyAccount;
