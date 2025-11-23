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
import Header from "./products/components/header";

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
    <main className="flex">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed z-50 md:hidden h-screen bg-white border-r top-0 left-0 w-[260px] transition-transform duration-300 ease-in-out
        ${isSidebarOpen ? "translate-x-0" : "-translate-x-[260px]"}`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <section className="flex-1 flex flex-col min-h-screen">
        <Header toggleSidebar={toggleSidebar} />
        <section className="flex-1 bg-[#eff3f4]">{children}</section>
      </section>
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