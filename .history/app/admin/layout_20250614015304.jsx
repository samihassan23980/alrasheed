"use client";

import AuthContextProvider, { useAuth } from "@/contexts/AuthContext";
import Sidebar from "./components/sidebar";
import Header from "./products/components/header";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
// import { CircularProgress } from "@nextui-org/react";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";
// import AdminLayout from "./components/AdminLayout";


"use client";

import { useState, useEffect } from "react";
import { usePathname } from "next/navigation";
import Sidebar from "./components/sidebar";
import Header from "./components/header";

export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Close sidebar on route change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  return (
    <main className="flex min-h-screen">

      {/* Desktop Sidebar */}
      <aside className="hidden md:block">
        <Sidebar />
      </aside>

      {/* Mobile Sidebar */}
      <aside
        className={`fixed z-50 md:hidden h-full bg-white border-r top-0 left-0 w-[260px] transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <Sidebar />
      </aside>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        <Header toggleSidebar={toggleSidebar} />
        <section className="flex-1 bg-[#eff3f4] p-4 overflow-y-auto">
          {children}
        </section>
      </div>
    </main>
  );
}

// function AdminChecking({ children }) {
//   const { user, isLoading } = useAuth();
//   const router = useRouter();

//   useEffect(() => {
//     if (!user && !isLoading) {
//       router.push("/login");
//     }
//   }, [user, isLoading]);

//   if (isLoading) {
//     return (
//       <div className="h-screen w-screen flex justify-center items-center">
//         <CircularProgress />
//       </div>
//     );
//   }

//   if (!user) {
//     return (
//       <div className="h-screen w-screen flex justify-center items-center">
//         <h1>Please Login First!</h1>
//       </div>
//     );
//   }

//   return <AdminLayout>{children}</AdminLayout>;
// }