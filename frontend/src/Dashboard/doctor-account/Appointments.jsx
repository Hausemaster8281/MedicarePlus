import React from "react";
import { formateDate } from "../../utils/formatDate.js";

const Appointments = ({ appointments }) => {
  console.log("appointments: ", appointments);
  
  if (!appointments || appointments.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No appointments yet</div>
        <p className="text-gray-500">Your appointments will appear here once patients book with you.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
      <table className="w-full min-w-max">
        <thead>
          <tr className="bg-gradient-to-r from-primaryColor to-blue-600 text-white text-sm font-semibold">
            <th className="py-4 px-6 text-left">Patient Name</th>
            <th className="py-4 px-6 text-left">Gender</th>
            <th className="py-4 px-6 text-left">Payment Status</th>
            <th className="py-4 px-6 text-left">Price</th>
            <th className="py-4 px-6 text-left">Booked On</th>
            <th className="py-4 px-6 text-left">Service</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {appointments?.map((item, index) => (
            <tr
              key={item._id}
              className={`${
                index % 2 === 0 ? "bg-gray-50" : "bg-white"
              } hover:bg-blue-50 transition-colors duration-200 border-b border-gray-100`}
            >
              <td className="py-4 px-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-primaryColor text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    {item.user.name?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-headingColor">
                      {item.user.name}
                    </div>
                    <div className="text-sm text-gray-500">
                      {item.user.email}
                    </div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <span className="capitalize text-gray-600">
                  {item.user.gender}
                </span>
              </td>
              <td className="py-4 px-6">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  item.status === 'paid' 
                    ? 'bg-green-100 text-green-800' 
                    : item.status === 'pending'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {item.status}
                </span>
              </td>
              <td className="py-4 px-6">
                <span className="font-semibold text-primaryColor">
                  ${item.ticketPrice}
                </span>
              </td>
              <td className="py-4 px-6 text-gray-600">
                {formateDate(item.updatedAt)}
              </td>
              <td className="py-4 px-6">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  {item.testName || 'General Consultation'}
                </span>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Appointments;
