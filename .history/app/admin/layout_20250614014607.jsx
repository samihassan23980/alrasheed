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

import Sidebar from "./components/sidebar";
import Header from "./products/components/header";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

export default function Layout({ children }) {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();

  const closeSidebar = () => setIsOpen(false);
  const toggleSidebar = () => setIsOpen(!isOpen);

  // Close sidebar on route change
  useEffect(() => {
    closeSidebar();
  }, [pathname]);

  return (
    <main className="flex">
      {/* Desktop Sidebar */}
      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-white z-50 transition-transform duration-300 md:hidden ${
          isOpen ? "translate-x-0" : "-translate-x-[260px]"
        }`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-h-screen">
        <Header toggleSidebar={toggleSidebar} />
        <div className="flex-1 bg-[#eff3f4]">{children}</div>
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