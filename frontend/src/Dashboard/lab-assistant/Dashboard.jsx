import React, { useState } from "react";
import Loader from "../../components/Loader/Loading";
import Error from "../../components/Error/Error";
import useFetchData from "../../hooks/useFetchData.jsx";
import { BASE_URL } from "../../config.js";
import Tabs from "./Tabs.jsx";
import Profile from "./Profile.jsx";
import TestResults from "./TestResults.jsx";

const Dashboard = () => {
  const { data, loading, error } = useFetchData(
    `${BASE_URL}/users/profile/me`
  );
  const [tab, setTab] = useState("overview");

  return (
    <section className="pt-20 pb-10 bg-gray-50 min-h-screen">
      <div className="max-w-[1170px] px-5 mx-auto">
        {loading && !error && <Loader />}
        {error && !loading && (
          <div className="text-center py-12">
            <Error errMessage={error} />
            <p className="mt-4 text-gray-600">
              Unable to load lab assistant profile. Please try refreshing the page.
            </p>
          </div>
        )}

        {!loading && !error && data && (
          <div className="grid lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
            <Tabs tab={tab} setTab={setTab} />
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-6">
                {tab === "overview" && (
                  <div>
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-8 p-6 bg-gradient-to-r from-green-50 to-teal-50 rounded-lg">
                      <figure className="w-32 h-32 lg:w-40 lg:h-40 flex-shrink-0">
                        <img 
                          src={data?.photo || "https://via.placeholder.com/150"} 
                          alt="Lab Assistant Profile" 
                          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg" 
                        />
                      </figure>

                      <div className="flex-1">
                        <span className="inline-block bg-green-600 text-white py-2 px-4 rounded-full text-sm font-semibold mb-3">
                          Lab Assistant
                        </span>

                        <h3 className="text-2xl lg:text-3xl font-bold text-headingColor mb-3">
                          {data?.name || "Lab Assistant"}
                        </h3>

                        <p className="text-textColor text-sm lg:text-base leading-relaxed mb-4">
                          {data?.email || "No email available"}
                        </p>
                        
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-500">Blood Type:</span>
                            <span className="ml-2 font-semibold text-primaryColor">
                              {data?.bloodType || "Not specified"}
                            </span>
                          </div>
                          <div>
                            <span className="text-gray-500">Gender:</span>
                            <span className="ml-2 font-semibold capitalize">
                              {data?.gender || "Not specified"}
                            </span>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                      <div className="bg-blue-50 p-6 rounded-lg text-center">
                        <h4 className="text-2xl font-bold text-blue-600 mb-2">0</h4>
                        <p className="text-gray-600">Tests Processed Today</p>
                      </div>
                      <div className="bg-green-50 p-6 rounded-lg text-center">
                        <h4 className="text-2xl font-bold text-green-600 mb-2">0</h4>
                        <p className="text-gray-600">Pending Results</p>
                      </div>
                      <div className="bg-purple-50 p-6 rounded-lg text-center">
                        <h4 className="text-2xl font-bold text-purple-600 mb-2">0</h4>
                        <p className="text-gray-600">Total Tests This Month</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-headingColor mb-4">Recent Activity</h4>
                      <p className="text-gray-500 text-center py-8">No recent activity to display</p>
                    </div>
                  </div>
                )}
                {tab === "tests" && (
                  <div>
                    <h2 className="text-xl font-bold text-headingColor mb-6">Test Results Management</h2>
                    <TestResults />
                  </div>
                )}
                {tab === "settings" && (
                  <div>
                    <h2 className="text-xl font-bold text-headingColor mb-6">Profile Settings</h2>
                    <Profile user={data || {}} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Fallback: Show dashboard even if no data */}
        {!loading && !error && !data && (
          <div className="grid lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
            <Tabs tab={tab} setTab={setTab} />
            <div className="lg:col-span-2">
              <div className="bg-white rounded-lg shadow-lg p-6">
                <div className="text-center py-12">
                  <h3 className="text-xl font-semibold text-headingColor mb-4">Welcome, Lab Assistant!</h3>
                  <p className="text-gray-600 mb-6">Your dashboard is ready. Complete your profile to get started.</p>
                  <button 
                    onClick={() => setTab("settings")}
                    className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 transition-colors"
                  >
                    Complete Profile
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
