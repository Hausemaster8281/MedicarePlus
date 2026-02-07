import React from "react";

const TestResults = () => {
  // Mock data for demonstration
  const testResults = [];

  if (testResults.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 text-lg mb-2">No test results to manage</div>
        <p className="text-gray-500">Test results will appear here for processing and management.</p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto bg-white rounded-lg shadow-sm">
      <table className="w-full min-w-max">
        <thead>
          <tr className="bg-gradient-to-r from-green-600 to-teal-600 text-white text-sm font-semibold">
            <th className="py-4 px-6 text-left">Patient Name</th>
            <th className="py-4 px-6 text-left">Test Type</th>
            <th className="py-4 px-6 text-left">Status</th>
            <th className="py-4 px-6 text-left">Date Requested</th>
            <th className="py-4 px-6 text-left">Actions</th>
          </tr>
        </thead>
        <tbody className="text-gray-700">
          {testResults.map((test, index) => (
            <tr
              key={test.id}
              className={`${
                index % 2 === 0 ? "bg-gray-50" : "bg-white"
              } hover:bg-green-50 transition-colors duration-200 border-b border-gray-100`}
            >
              <td className="py-4 px-6">
                <div className="flex items-center">
                  <div className="w-10 h-10 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold mr-3">
                    {test.patientName?.charAt(0).toUpperCase()}
                  </div>
                  <div>
                    <div className="font-semibold text-headingColor">
                      {test.patientName}
                    </div>
                    <div className="text-sm text-gray-500">
                      ID: {test.patientId}
                    </div>
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <span className="bg-blue-100 text-blue-800 px-2 py-1 rounded text-sm">
                  {test.testType}
                </span>
              </td>
              <td className="py-4 px-6">
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  test.status === 'completed' 
                    ? 'bg-green-100 text-green-800' 
                    : test.status === 'processing'
                    ? 'bg-yellow-100 text-yellow-800'
                    : 'bg-red-100 text-red-800'
                }`}>
                  {test.status}
                </span>
              </td>
              <td className="py-4 px-6 text-gray-600">
                {test.dateRequested}
              </td>
              <td className="py-4 px-6">
                <button className="bg-green-600 hover:bg-green-700 text-white px-3 py-1 rounded text-sm transition-colors">
                  Process
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TestResults;
