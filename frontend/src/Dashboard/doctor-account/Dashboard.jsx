import React, { useState } from "react";
import Loader from "../../components/Loader/Loading";
import Error from "../../components/Error/Error";
import useFetchData from "../../hooks/useFetchData.jsx";
import { BASE_URL } from "../../config.js";
import Tabs from "./Tabs.jsx";
import starIcon from "../../assets/images/Star.png";
import DoctorAbout from "../../pages/Doctors/DoctorAbout.jsx";
import Profile from "./Profile.jsx";
import Appointments from "./Appointments.jsx";
import AIModels from "./AIModels.jsx";
import PatientList from "./PatientList.jsx";
import TaskList from "./TaskList.jsx";

const Dashboard = () => {
  const { data, loading, error } = useFetchData(
    `${BASE_URL}/doctors/profile/me`
  );
  const [tab, setTab] = useState("overview");

  return (
    <section className="pt-20 pb-10 bg-gray-50 min-h-screen">
      <div className="max-w-[1170px] px-5 mx-auto">
        {loading && !error && <Loader />}
        {error && !loading && <Error />}

        {!loading && !error && (
          <div className="grid lg:grid-cols-3 gap-[30px] lg:gap-[50px]">
            <Tabs tab={tab} setTab={setTab} />
            <div className="lg:col-span-2">
              {data.isApproved === "pending" && (
                <div className="flex p-4 mb-6 text-yellow-800 bg-yellow-50 rounded-lg border border-yellow-200 shadow-sm">
                  <svg
                    aria-hidden="true"
                    className="flex-shrink-0 w-5 h-5 mt-0.5"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h1a1 1 0 100-2v-3a1 1 0 00-1-1H9z"
                      clipRule="evenodd"
                    ></path>
                  </svg>
                  <span className="sr-only">Info</span>
                  <div className="ml-3 text-sm font-medium">
                    To get approval please complete your profile. We&apos;ll
                    review manually and approve within 3 days.
                  </div>
                </div>
              )}

              <div className="bg-white rounded-lg shadow-lg p-6">
                {tab === "overview" && (
                  <div>
                    <div className="flex flex-col lg:flex-row items-start lg:items-center gap-6 mb-8 p-6 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg">
                      <figure className="w-32 h-32 lg:w-40 lg:h-40 flex-shrink-0">
                        <img 
                          src={data?.photo || "https://ui-avatars.com/api/?name=" + encodeURIComponent(data?.name || "Dr") + "&background=0067FF&color=fff&size=160"} 
                          alt="Doctor Profile" 
                          className="w-full h-full object-cover rounded-full border-4 border-white shadow-lg" 
                        />
                      </figure>

                      <div className="flex-1">
                        <span className="inline-block bg-primaryColor text-white py-2 px-4 rounded-full text-sm font-semibold mb-3">
                          {data.specialization || "Doctor"}
                        </span>

                        <h3 className="text-2xl lg:text-3xl font-bold text-headingColor mb-3">
                          {data.name}
                        </h3>

                        <div className="flex items-center gap-2 mb-3">
                          <span className="flex items-center gap-1 text-headingColor text-sm lg:text-base font-semibold">
                            <img src={starIcon} alt="Rating" className="w-4 h-4" />
                            {data.averageRating || 0}
                          </span>
                          <span className="text-textColor text-sm lg:text-base">
                            ({data.totalRating || 0} reviews)
                          </span>
                        </div>
                        
                        <p className="text-textColor text-sm lg:text-base leading-relaxed">
                          {data?.bio || "No bio available"}
                        </p>
                      </div>
                    </div>
                    
                    <DoctorAbout
                      name={data.name}
                      about={data.about}
                      qualifications={data.qualifications}
                      experiences={data.experiences}
                    />
                  </div>
                )}
                {tab === "ai-models" && <AIModels />}
                {tab === "patients" && <PatientList />}
                {tab === "appointments" && (
                  <div>
                    <h2 className="text-xl font-bold text-headingColor mb-6">My Appointments</h2>
                    <Appointments appointments={data.appointments} />
                  </div>
                )}
                {tab === "tasks" && <TaskList />}
                {tab === "settings" && (
                  <div>
                    <h2 className="text-xl font-bold text-headingColor mb-6">Profile Settings</h2>
                    <Profile doctorData={data} />
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

export default Dashboard;
