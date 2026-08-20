import React, { useState, useEffect, useContext } from "react";
import { BASE_URL } from "../../config.js";
import { authContext } from "../../context/AuthContext.jsx";
import { toast } from "react-toastify";
import { BiShield, BiAlarmExclamation, BiUser, BiTime } from "react-icons/bi";

const AccessLog = () => {
  const { token } = useContext(authContext);
  const [logs, setLogs] = useState([]);
  const [issues, setIssues] = useState([]);
  const [loading, setLoading] = useState(true);
  const [issueForm, setIssueForm] = useState({ logId: null, description: "" });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [logsRes, issuesRes] = await Promise.all([
          fetch(`${BASE_URL}/access-logs/my`, { headers: { Authorization: `Bearer ${token}` } }),
          fetch(`${BASE_URL}/access-logs/issues`, { headers: { Authorization: `Bearer ${token}` } }),
        ]);
        const logsData = await logsRes.json();
        const issuesData = await issuesRes.json();
        setLogs(logsData.data || []);
        setIssues(issuesData.data || []);
      } catch (e) { console.error(e); }
      setLoading(false);
    };
    fetchData();
  }, [token]);

  const raiseIssue = async (logId) => {
    if (!issueForm.description.trim()) {
      toast.error("Please describe your concern");
      return;
    }
    try {
      const res = await fetch(`${BASE_URL}/access-logs/issues`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ logEntryId: logId, description: issueForm.description }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.detail || "Failed");
      toast.success("Issue raised successfully");
      setIssueForm({ logId: null, description: "" });
      // Refresh issues
      const issuesRes = await fetch(`${BASE_URL}/access-logs/issues`, { headers: { Authorization: `Bearer ${token}` } });
      const issuesData = await issuesRes.json();
      setIssues(issuesData.data || []);
    } catch (err) { toast.error(err.message); }
  };

  if (loading) return <p className="text-center py-8 text-gray-400">Loading...</p>;

  return (
    <div>
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 bg-orange-500 rounded-xl text-white flex items-center justify-center text-xl">
          <BiShield />
        </div>
        <div>
          <h2 className="text-xl font-bold text-headingColor">Access Log</h2>
          <p className="text-sm text-textColor">Track who accessed or modified your records</p>
        </div>
      </div>

      {/* Raised Issues */}
      {issues.length > 0 && (
        <div className="mb-6">
          <h3 className="font-semibold text-headingColor mb-3 flex items-center gap-2">
            <BiAlarmExclamation className="text-red-500" /> Your Raised Issues ({issues.length})
          </h3>
          <div className="space-y-2">
            {issues.map((issue) => (
              <div key={issue.id} className="p-3 bg-red-50 border border-red-100 rounded-xl text-sm">
                <div className="flex justify-between items-start">
                  <p className="font-medium text-red-800">{issue.description}</p>
                  <span className={`text-xs px-2 py-1 rounded-full font-semibold ${
                    issue.status === "open" ? "bg-red-100 text-red-700" : "bg-green-100 text-green-700"
                  }`}>
                    {issue.status}
                  </span>
                </div>
                <p className="text-red-600 text-xs mt-1">
                  Regarding: {issue.logAction} by {issue.logAccessedBy} • {issue.createdAt}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Access Log Entries */}
      {logs.length === 0 ? (
        <div className="text-center py-12 text-gray-400">
          <BiShield className="text-5xl mx-auto mb-3 opacity-30" />
          <p>No access records yet</p>
        </div>
      ) : (
        <div className="space-y-3">
          {[...logs].reverse().map((log) => {
            const hasIssue = issues.some(i => i.logEntryId === log.id);
            return (
              <div key={log.id} className="p-4 bg-white border border-gray-100 rounded-xl hover:shadow-sm transition-shadow">
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3">
                    <div className={`w-9 h-9 rounded-full flex items-center justify-center text-white text-sm flex-shrink-0 ${
                      log.accessedByRole === "doctor" ? "bg-primaryColor" : "bg-gray-500"
                    }`}>
                      <BiUser />
                    </div>
                    <div>
                      <p className="font-semibold text-headingColor">{log.action}</p>
                      <p className="text-sm text-textColor">by {log.accessedByName} ({log.accessedByRole})</p>
                      {log.details && <p className="text-xs text-gray-400 mt-1">{log.details}</p>}
                    </div>
                  </div>
                  <div className="text-right flex-shrink-0">
                    <p className="text-xs text-gray-400 flex items-center gap-1">
                      <BiTime /> {new Date(log.timestamp).toLocaleString()}
                    </p>
                  </div>
                </div>

                {/* Raise issue button */}
                {!hasIssue && (
                  <div className="mt-3 pt-3 border-t border-gray-50">
                    {issueForm.logId === log.id ? (
                      <div className="flex gap-2">
                        <input
                          value={issueForm.description}
                          onChange={(e) => setIssueForm({ ...issueForm, description: e.target.value })}
                          className="input-field flex-1 text-sm"
                          placeholder="Describe your concern..."
                        />
                        <button onClick={() => raiseIssue(log.id)} className="btn bg-red-500 text-white text-xs px-3">
                          Submit
                        </button>
                        <button onClick={() => setIssueForm({ logId: null, description: "" })} className="text-xs text-gray-400 hover:text-gray-600">
                          Cancel
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setIssueForm({ logId: log.id, description: "" })}
                        className="text-xs text-red-500 hover:text-red-700 font-semibold flex items-center gap-1"
                      >
                        <BiAlarmExclamation /> Raise Issue
                      </button>
                    )}
                  </div>
                )}
                {hasIssue && (
                  <p className="text-xs text-orange-500 mt-2 font-semibold">⚠ Issue raised</p>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};

export default AccessLog;
