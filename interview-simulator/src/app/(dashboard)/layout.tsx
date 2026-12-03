"use client";
import { usePathname } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  
  // Detect active interview session room (e.g. /interview/123-abc)
  const isSessionRoom = pathname.includes("/interview/") && !pathname.endsWith("/setup");

  if (isSessionRoom) {
    return (
      <div className="flex flex-col h-screen bg-background text-on-background dark:bg-surface-900 overflow-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-on-background">
      <Navbar />
      <main className="flex-grow px-margin-mobile md:px-margin-desktop py-12 max-w-container-max mx-auto w-full page-enter">
        {children}
      </main>
    </div>
  );
}
