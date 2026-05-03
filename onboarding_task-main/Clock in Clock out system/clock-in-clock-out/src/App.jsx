import { useState, useEffect, useRef } from "react";
import "./App.css";

function App() {
  const [time, setTime] = useState(0);
  const [effective, setEffective] = useState(0);
  const [grossHours, setGrossHours] = useState(0);
  const [status, setStatus] = useState(false);
  const [date, setDate] = useState(new Date());
  const [infoStatus, setInfoStatus] = useState(false);
  const [isClockedIn, setIsClockedIn] = useState(false);
  const [onBreak, setOnBreak] = useState(false);
  const [logs, setLogs] = useState([]);
  const [taskInput, setTaskInput] = useState("");
  const [selectedDate, setSelectedDate] = useState("");

  const [clockInTime, setClockInTime] = useState(null);
  const [breakStartTime, setBreakStartTime] = useState(null);
  const [totalBreakTime, setTotalBreakTime] = useState(0);
  const [expandedDates, setExpandedDates] = useState({});

  const infoRef = useRef(null);

  // Load logs from localStorage on mount
  useEffect(() => {
    const storedLogs = localStorage.getItem("timeLogs");
    if (storedLogs) {
      try {
        const parsed = JSON.parse(storedLogs);

        // Migration: Convert old array format to grouped format if needed
        if (Array.isArray(parsed)) {
          const grouped = parsed.reduce((acc, log) => {
            acc[log.date] = acc[log.date] || [];
            acc[log.date].push(log);
            return acc;
          }, {});
          localStorage.setItem("timeLogs", JSON.stringify(grouped));
          setLogs(parsed);
          return;
        }

        // Convert grouped logs to flat array for state
        const logsArray = Object.values(parsed)
          .flat()
          .sort((a, b) => b.timestamp - a.timestamp);
        setLogs(logsArray);
      } catch (e) {
        console.error("Failed to parse logs from localStorage", e);
        setLogs([]);
      }
    }
  }, []);

  // Save logs to localStorage on update
  useEffect(() => {
    if (logs.length === 0) return;

    try {
      // Group logs by date before saving
      const groupedByDate = logs.reduce((acc, log) => {
        acc[log.date] = acc[log.date] || [];
        acc[log.date].push(log);
        return acc;
      }, {});

      localStorage.setItem("timeLogs", JSON.stringify(groupedByDate));
    } catch (e) {
      console.error("Failed to save logs to localStorage", e);
      if (e.name === "QuotaExceededError") {
        alert("Storage is full! Please export and clear your logs.");
      }
    }
  }, [logs]);

  useEffect(() => {
    const timer = setInterval(() => {
      setDate(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    let interval;
    if (isClockedIn && clockInTime) {
      interval = setInterval(() => {
        const now = new Date();
        const totalTime = (now - clockInTime) / 1000;
        const effectiveTime = totalTime - totalBreakTime;

        setTime(Math.floor(totalTime));
        setGrossHours(Math.floor(totalTime));
        setEffective(Math.floor(effectiveTime));
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isClockedIn, clockInTime, totalBreakTime, onBreak]);

  useEffect(() => {
    function handleClickOutside(event) {
      if (infoRef.current && !infoRef.current.contains(event.target)) {
        setInfoStatus(false);
      }
    }
    if (infoStatus) {
      document.addEventListener("mousedown", handleClickOutside);
    }
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, [infoStatus]);

  function formatTime(seconds) {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    return `${String(hrs).padStart(2, "0")}:${String(mins).padStart(
      2,
      "0"
    )}:${String(secs).padStart(2, "0")}`;
  }

  function handleBreakin() {
    const now = new Date();
    setBreakStartTime(now);
    addLog("Break-In", now);
    setOnBreak(true);
  }

  function handleBreakout() {
    const now = new Date();
    if (breakStartTime) {
      const diff = (now - breakStartTime) / 1000;
      setTotalBreakTime((prev) => prev + diff);
    }
    addLog("Break-Out", now);
    setOnBreak(false);
  }

  function handleClockIn() {
    const now = new Date();
    setClockInTime(now);
    setTotalBreakTime(0);
    setEffective(0);
    setGrossHours(0);
    addLog("Clock-In", now, taskInput);
    setStatus(false);
    setIsClockedIn(true);
    setOnBreak(false);
    setTime(0);
    setTaskInput("");
  }

  function handleClockOut() {
    const now = new Date();
    const task = prompt("Please enter your completed tasks for the day:");
    if (clockInTime) {
      const totalTime = (now - clockInTime) / 1000;
      const effectiveTime = totalTime - totalBreakTime;
      setGrossHours(Math.floor(totalTime));
      setEffective(Math.floor(effectiveTime));
    }
    setIsClockedIn(false);
    setOnBreak(false);
    addLog("Clock-Out", now, task || "No tasks specified");
  }

  function handleInfoBtn() {
    setInfoStatus(true);
  }

  function toggleDateLogs(date) {
    setExpandedDates((prev) => ({
      ...prev,
      [date]: !prev[date],
    }));
  }

  function addLog(action, datetime, note = "") {
    const newLog = createLog(action, datetime, note);
    setLogs((prevLogs) => [newLog, ...prevLogs]);
  }

  function createLog(action, datetime, note = "") {
    if (!datetime || !(datetime instanceof Date)) {
      datetime = new Date();
    }

    const dateStr = datetime.toLocaleDateString("en-CA");
    const timeStr = datetime.toLocaleTimeString("en-US", {
      hour12: false,
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });

    return {
      action,
      time: timeStr,
      date: dateStr,
      week: getWeekNumber(datetime),
      note,
      timestamp: datetime.getTime(),
    };
  }

  function getWeekNumber(d) {
    const date = new Date(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()));
    const dayNum = date.getUTCDay() || 7;
    date.setUTCDate(date.getUTCDate() + 4 - dayNum);
    const yearStart = new Date(Date.UTC(date.getUTCFullYear(), 0, 1));
    return Math.ceil(((date - yearStart) / 86400000 + 1) / 7);
  }

  // Group logs by date for display
  const groupedByDate = logs.reduce((acc, log) => {
    acc[log.date] = acc[log.date] || [];
    acc[log.date].push(log);
    return acc;
  }, {});

  // Filter logs for the info panel
  const filteredLogs = selectedDate
    ? logs.filter((log) => log.date === selectedDate)
    : logs;

  function exportLogs() {
    const dataStr = JSON.stringify(logs, null, 2);
    const blob = new Blob([dataStr], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `time-logs-${new Date().toISOString().split("T")[0]}.json`;
    link.click();
  }

  function importLogs(event) {
    const file = event.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const imported = JSON.parse(e.target.result);
        if (Array.isArray(imported)) {
          setLogs((prev) => [...imported, ...prev]);
        }
      } catch (e) {
        alert("Failed to import logs: Invalid file format");
      }
    };
    reader.readAsText(file);
  }

  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center p-6">
      <header className="bg-purple-700 text-white font-bold text-2xl p-4 flex items-center justify-center rounded-2xl w-full max-w-xl shadow-lg">
        <svg
          fill="#ffffff"
          version="1.1"
          width="34px"
          height="34px"
          viewBox="0 0 413.107 413.107"
        >
          <path d="M228.749,361.374c..." />
        </svg>
        <div className="ml-3">Clock In/Out System</div>
      </header>

      <main className="bg-white mt-8 w-full max-w-xl rounded-2xl shadow-lg p-6 text-center">
        <h2 className="text-xl font-semibold mb-2">Current Time</h2>
        <p className="text-2xl font-mono text-purple-700 mb-4">
          {date.toLocaleTimeString()}
        </p>

        {!isClockedIn ? (
          <button
            className="bg-green-500 hover:bg-green-600 text-white py-2 px-6 rounded-lg transition"
            onClick={() => setStatus(true)}
          >
            Clock In
          </button>
        ) : onBreak ? (
          <div className="mb-6">
            <button
              className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded-lg"
              onClick={handleBreakout}
            >
              Break-Out
            </button>
          </div>
        ) : (
          <div className="space-x-3 mb-6">
            <button
              className="bg-red-500 hover:bg-red-600 text-white py-2 px-4 rounded-lg"
              onClick={handleClockOut}
            >
              Clock Out
            </button>
            <button
              className="bg-yellow-400 hover:bg-yellow-500 text-white py-2 px-4 rounded-lg"
              onClick={handleBreakin}
            >
              Break-In
            </button>
          </div>
        )}

        {status && (
          <div className="flex flex-col items-center space-y-2 mt-4">
            <input
              type="text"
              value={taskInput}
              onChange={(e) => setTaskInput(e.target.value)}
              className="border p-2 w-full rounded-md"
              placeholder="Enter message or task"
            />
            <button
              className="bg-purple-500 hover:bg-purple-600 text-white px-4 py-2 rounded-md"
              onClick={handleClockIn}
            >
              Submit & Clock In
            </button>
          </div>
        )}
      </main>

      <div className="mt-6 w-full max-w-xl bg-white p-4 rounded-2xl shadow-md text-center">
        <div className="text-md font-medium text-gray-700 flex justify-evenly items-center">
          <p>
            Effective Time:{" "}
            <span className="font-mono">{formatTime(effective)}</span>
          </p>
          <p>
            Gross Hours:{" "}
            <span className="font-mono">{formatTime(grossHours)}</span>
          </p>
          <button onClick={handleInfoBtn} className="cursor-pointer">
            ℹ️
          </button>
        </div>
      </div>

      {infoStatus && (
        <div
          ref={infoRef}
          className="mt-6 w-full max-w-xl bg-white p-4 rounded-2xl shadow-md text-left"
        >
          <div className="flex justify-between items-center mb-2">
            <h3 className="text-lg font-semibold">Timesheet Records</h3>
            <div className="flex space-x-2">
              <button
                onClick={exportLogs}
                className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded"
              >
                Export
              </button>
              <label className="text-xs bg-green-100 text-green-600 px-2 py-1 rounded cursor-pointer">
                Import
                <input
                  type="file"
                  accept=".json"
                  onChange={importLogs}
                  className="hidden"
                />
              </label>
            </div>
          </div>
          <input
            type="date"
            className="border mb-4 p-2 rounded-md w-full"
            onChange={(e) => setSelectedDate(e.target.value)}
          />
          {filteredLogs.length === 0 ? (
            <p className="text-sm text-gray-500">No logs found</p>
          ) : (
            filteredLogs.map((log, idx) => (
              <p key={idx} className="text-sm text-gray-800 py-1 border-b">
                {log.action} on <strong>{log.date}</strong> at{" "}
                <span className="font-mono">{log.time}</span>{" "}
                {log.note && `— ${log.note}`}
              </p>
            ))
          )}

          <button
            className="mt-2 text-xs text-red-600 underline"
            onClick={() => {
              if (window.confirm("Are you sure you want to clear all logs?")) {
                setLogs([]);
                localStorage.removeItem("timeLogs");
              }
            }}
          >
            Clear Logs
          </button>
        </div>
      )}

      <div className="mt-6 w-full max-w-xl bg-white p-4 rounded-2xl shadow-md text-left">
        <h3 className="text-lg font-semibold mb-4">Daily Summary</h3>
        {Object.entries(groupedByDate)
          .sort(([dateA], [dateB]) => new Date(dateB) - new Date(dateA))
          .map(([date, dayLogs]) => {
            // Sort logs chronologically for the day
            const sortedLogs = dayLogs.sort(
              (a, b) => a.timestamp - b.timestamp
            );

            let totalEffective = 0;
            let totalGross = 0;
            let currentClockIn = null;
            let currentBreakIn = null;
            let totalBreakTime = 0;

            // Process all logs in order
            sortedLogs.forEach((log) => {
              if (log.action === "Clock-In") {
                currentClockIn = log.timestamp;
              } else if (log.action === "Clock-Out" && currentClockIn) {
                const workDuration = (log.timestamp - currentClockIn) / 1000;
                totalEffective += workDuration;
                totalGross += workDuration - totalBreakTime;
                currentClockIn = null;
                totalBreakTime = 0;
              } else if (log.action === "Break-In" && currentClockIn) {
                currentBreakIn = log.timestamp;
              } else if (log.action === "Break-Out" && currentBreakIn) {
                totalBreakTime += (log.timestamp - currentBreakIn) / 1000;
                currentBreakIn = null;
              }
            });

            // Handle case where user is still clocked in
            if (currentClockIn) {
              const now = new Date().getTime();
              const workDuration = (now - currentClockIn) / 1000;
              totalEffective += workDuration;
              totalGross += workDuration - totalBreakTime;
            }

            return (
              <div key={date} className="border-b py-3">
                <div className="flex justify-between items-center">
                  <div className="font-semibold text-purple-700">{date}</div>
                  <div className="flex items-center gap-4 text-sm">
                    <span>
                      Effective: {formatTime(Math.floor(totalEffective))}
                    </span>
                    <span>Gross: {formatTime(Math.floor(totalGross))}</span>
                    <button
                      onClick={() => toggleDateLogs(date)}
                      className="text-gray-500 hover:text-gray-700"
                    >
                      {expandedDates[date] ? "▼" : "▶"}
                    </button>
                  </div>
                </div>
                {expandedDates[date] && (
                  <ul className="text-sm mt-2 ml-2 space-y-1 text-gray-700">
                    {sortedLogs
                      .sort((a, b) => b.timestamp - a.timestamp)
                      .map((log, idx) => (
                        <li key={idx} className="py-1 border-b border-gray-100">
                          <strong>{log.action}</strong> at{" "}
                          <span className="font-mono">{log.time}</span>{" "}
                          {log.note && `— ${log.note}`}
                        </li>
                      ))}
                  </ul>
                )}
              </div>
            );
          })}
      </div>
    </div>
  );
}

export default App;
