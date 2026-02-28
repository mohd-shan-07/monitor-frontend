import Sidebar from "@/components/layout/Sidebar";
import { SocketProvider } from "@/components/providers/SocketProvider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <SocketProvider>
      <div className="flex h-screen overflow-hidden bg-gray-50 dark:bg-gray-950">
        <Sidebar />
        <main className="flex-1 overflow-y-auto">
          {/* Header can go here later */}
          <div className="p-8">
            {children}
          </div>
        </main>
      </div>
    </SocketProvider>
  );
}