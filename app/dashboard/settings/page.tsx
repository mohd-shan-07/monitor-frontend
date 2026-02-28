"use client";

export default function SettingsPage() {
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-gray-900 dark:text-white">System Settings</h1>
      <div className="mt-8 max-w-2xl space-y-6">
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold">Notification Preferences</h2>
          <p className="text-sm text-gray-500 mt-1">Configure your email and alert triggers.</p>
        </div>
        <div className="bg-white dark:bg-gray-900 p-6 rounded-xl border border-gray-200 dark:border-gray-800">
          <h2 className="font-semibold">Session Management</h2>
          <p className="text-sm text-gray-500 mt-1">Auto-logout settings and security timeouts.</p>
        </div>
      </div>
    </div>
  );
}