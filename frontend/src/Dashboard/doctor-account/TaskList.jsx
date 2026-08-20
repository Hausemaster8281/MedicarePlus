import React, { useState, useEffect, useContext } from "react";
import { BASE_URL } from "../../config.js";
import { authContext } from "../../context/AuthContext.jsx";
import { toast } from "react-toastify";
import { BiPlus, BiCheck, BiTrash, BiCalendar } from "react-icons/bi";

const TaskList = () => {
  const { token } = useContext(authContext);
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  const [newDue, setNewDue] = useState("");
  const [loading, setLoading] = useState(true);

  const today = new Date();
  const currentMonth = today.getMonth();
  const currentYear = today.getFullYear();

  const fetchTasks = async () => {
    try {
      const res = await fetch(`${BASE_URL}/doctors/tasks`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setTasks(data.data || []);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  useEffect(() => { fetchTasks(); }, []);

  const addTask = async (e) => {
    e.preventDefault();
    if (!newTask.trim()) return;
    try {
      const res = await fetch(`${BASE_URL}/doctors/tasks`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ title: newTask, dueDate: newDue }),
      });
      if (res.ok) {
        setNewTask("");
        setNewDue("");
        fetchTasks();
      }
    } catch (e) { toast.error("Failed to add task"); }
  };

  const toggleTask = async (id, completed) => {
    try {
      await fetch(`${BASE_URL}/doctors/tasks/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
        body: JSON.stringify({ completed: !completed }),
      });
      fetchTasks();
    } catch (e) { toast.error("Failed"); }
  };

  const deleteTask = async (id) => {
    try {
      await fetch(`${BASE_URL}/doctors/tasks/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      fetchTasks();
    } catch (e) { toast.error("Failed"); }
  };

  // Mini calendar
  const daysInMonth = new Date(currentYear, currentMonth + 1, 0).getDate();
  const firstDay = new Date(currentYear, currentMonth, 1).getDay();
  const monthName = today.toLocaleString('default', { month: 'long' });
  const taskDates = tasks.filter(t => !t.completed).map(t => t.dueDate);

  const calDays = [];
  for (let i = 0; i < firstDay; i++) calDays.push(null);
  for (let d = 1; d <= daysInMonth; d++) calDays.push(d);

  const pending = tasks.filter(t => !t.completed).length;
  const done = tasks.filter(t => t.completed).length;

  return (
    <div>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Tasks */}
        <div className="lg:col-span-2">
          <h2 className="text-xl font-bold text-headingColor mb-2">To-Do List</h2>
          <p className="text-sm text-textColor mb-4">{pending} pending • {done} completed</p>

          {/* Add task */}
          <form onSubmit={addTask} className="flex gap-2 mb-6">
            <input
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              className="input-field flex-1"
              placeholder="Add a new task..."
            />
            <input
              type="date"
              value={newDue}
              onChange={(e) => setNewDue(e.target.value)}
              className="input-field w-40"
            />
            <button type="submit" className="btn medical-gradient text-white px-4 flex-shrink-0">
              <BiPlus className="text-xl" />
            </button>
          </form>

          {/* Task list */}
          {loading ? (
            <p className="text-gray-400 text-center py-8">Loading...</p>
          ) : tasks.length === 0 ? (
            <div className="text-center py-12 text-gray-400">
              <BiCheck className="text-5xl mx-auto mb-2 opacity-30" />
              <p>No tasks yet. Add one above!</p>
            </div>
          ) : (
            <div className="space-y-2">
              {tasks.sort((a, b) => (a.completed === b.completed ? 0 : a.completed ? 1 : -1)).map((t) => (
                <div
                  key={t.id}
                  className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${
                    t.completed 
                      ? "bg-gray-50 border-gray-100 opacity-60" 
                      : "bg-white border-gray-200 hover:border-primaryColor hover:shadow-sm"
                  }`}
                >
                  <button
                    onClick={() => toggleTask(t.id, t.completed)}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center flex-shrink-0 transition-all ${
                      t.completed
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300 hover:border-primaryColor"
                    }`}
                  >
                    {t.completed && <BiCheck />}
                  </button>
                  <div className="flex-1 min-w-0">
                    <p className={`font-medium truncate ${t.completed ? "line-through text-gray-400" : "text-headingColor"}`}>
                      {t.title}
                    </p>
                    {t.dueDate && (
                      <p className="text-xs text-gray-400 flex items-center gap-1 mt-0.5">
                        <BiCalendar /> {t.dueDate}
                      </p>
                    )}
                  </div>
                  <button onClick={() => deleteTask(t.id)} className="text-red-400 hover:text-red-600 flex-shrink-0">
                    <BiTrash />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Mini Calendar */}
        <div className="bg-white border border-gray-100 rounded-2xl p-5 h-fit">
          <h3 className="font-bold text-headingColor text-center mb-4">
            {monthName} {currentYear}
          </h3>
          <div className="grid grid-cols-7 gap-1 text-center text-xs">
            {["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"].map(d => (
              <div key={d} className="font-bold text-gray-400 py-1">{d}</div>
            ))}
            {calDays.map((d, i) => {
              if (!d) return <div key={`e${i}`} />;
              const dateStr = `${currentYear}-${String(currentMonth + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
              const isToday = d === today.getDate();
              const hasTask = taskDates.includes(dateStr);
              return (
                <div
                  key={i}
                  className={`py-1.5 rounded-lg relative text-sm ${
                    isToday
                      ? "medical-gradient text-white font-bold"
                      : hasTask
                      ? "bg-blue-50 text-primaryColor font-semibold"
                      : "text-gray-600 hover:bg-gray-50"
                  }`}
                >
                  {d}
                  {hasTask && !isToday && (
                    <div className="w-1 h-1 rounded-full bg-primaryColor mx-auto mt-0.5" />
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default TaskList;
