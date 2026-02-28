"use client";

import { useEffect, useState } from "react";
import { useSocket } from "@/components/providers/SocketProvider";
import { motion, AnimatePresence } from "framer-motion";
import { Monitor, Smartphone, Globe, Search, Download, AlertCircle } from "lucide-react";

export default function LiveTrafficPage() {
  const { socket, isConnected } = useSocket();
  const [logs, setLogs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch initial historical logs
  useEffect(() => {
    const fetchLogs = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch("http://localhost:5000/api/track/logs", {
          headers: { Authorization: `Bearer ${token}` }
        });
        const data = await res.json();
        if (res.ok) setLogs(data);
      } catch (error) {
        console.error("Failed to fetch logs");
      } finally {
        setLoading(false);
      }
    };
    fetchLogs();
  }, []);

  // Listen for real-time WebSocket events
  useEffect(() => {
    if (!socket) return;

    const handleNewActivity = (newLog: any) => {
      // Add the new log to the top of the list and keep only the latest 100
      setLogs((prevLogs) => [newLog, ...prevLogs].slice(0, 100));
    };

    socket.on("new_activity", handleNewActivity);
    return () => { socket.off("new_activity", handleNewActivity); };
  }, [socket]);

  const filteredLogs = logs.filter(log => 
    log.ip.includes(searchTerm) || 
    (log.projectId?.name || log.projectName)?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white flex items-center gap-3">
            Live Traffic
            <span className="relative flex h-3 w-3">
              <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isConnected ? 'bg-green-400' : 'bg-red-400'}`}></span>
              <span className={`relative inline-flex rounded-full h-3 w-3 ${isConnected ? 'bg-green-500' : 'bg-red-500'}`}></span>
            </span>
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Real-time visitor monitoring across all projects.</p>
        </div>

        <div className="flex gap-3 w-full sm:w-auto">
          <div className="relative flex-1 sm:w-64">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
            <input 
              type="text" 
              placeholder="Search IP or Project..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-9 pr-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm focus:ring-2 focus:ring-indigo-500 outline-none dark:text-white"
            />
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-900 border border-gray-200 dark:border-gray-800 rounded-lg text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
            <Download className="w-4 h-4" />
            Export
          </button>
        </div>
      </div>

      {/* Traffic Table */}
      <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-gray-50 dark:bg-gray-800/50 text-gray-500 dark:text-gray-400 font-medium border-b border-gray-100 dark:border-gray-800">
              <tr>
                <th className="px-6 py-4">Project</th>
                <th className="px-6 py-4">IP Address</th>
                <th className="px-6 py-4">Location</th>
                <th className="px-6 py-4">Device / Browser</th>
                <th className="px-6 py-4">Path Visited</th>
                <th className="px-6 py-4">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100 dark:divide-gray-800">
              {loading ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">Loading traffic data...</td></tr>
              ) : filteredLogs.length === 0 ? (
                <tr><td colSpan={6} className="px-6 py-8 text-center text-gray-500">No traffic logs found.</td></tr>
              ) : (
                <AnimatePresence>
                  {filteredLogs.map((log) => (
                    <motion.tr 
                      key={log._id || Math.random()}
                      initial={{ opacity: 0, backgroundColor: "#eef2ff" }} // Flash indigo on new entry
                      animate={{ opacity: 1, backgroundColor: "transparent" }}
                      transition={{ duration: 0.5 }}
                      className="hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors text-gray-700 dark:text-gray-300"
                    >
                      <td className="px-6 py-4 font-medium text-gray-900 dark:text-white">
                        {log.projectId?.name || log.projectName || "Unknown"}
                      </td>
                      <td className="px-6 py-4 font-mono text-xs">{log.ip}</td>
                      <td className="px-6 py-4 flex items-center gap-2">
                        <Globe className="w-4 h-4 text-gray-400" />
                        {log.country || "Unknown"}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          {log.device === 'Mobile' ? <Smartphone className="w-4 h-4 text-gray-400" /> : <Monitor className="w-4 h-4 text-gray-400" />}
                          <span>{log.browser} on {log.os}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 truncate max-w-[200px]">{log.pageVisited}</td>
                      <td className="px-6 py-4 text-gray-500">
                        {new Date(log.timestamp).toLocaleTimeString()}
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}