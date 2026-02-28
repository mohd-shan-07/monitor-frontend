"use client";

export default function SecurityPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Security & IP Control</h1>
      <p className="text-gray-500 mt-2">Manage blocked IPs and monitor suspicious activity alerts.</p>
      
      <div className="mt-8 bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
        <h2 className="text-xl font-semibold mb-4">Blocked IP List</h2>
        <p className="text-gray-400">No blocked IPs at this time. System is secure.</p>
      </div>
    </div>
  );
}