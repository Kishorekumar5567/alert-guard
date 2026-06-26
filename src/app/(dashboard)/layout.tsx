import { Sidebar } from "@/components/layout/Sidebar";
import { Header } from "@/components/layout/Header";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar - fixed width */}
      <div className="w-72 flex-shrink-0 border-r border-border bg-card hidden md:block">
        <Sidebar />
      </div>
      
      {/* Main Content Area */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden relative">
        <Header />
        
        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto overflow-x-hidden p-6 lg:p-10 relative">
          <div className="mx-auto max-w-7xl w-full">
            {children}
          </div>
        </div>
      </main>
    </div>
  );
}
