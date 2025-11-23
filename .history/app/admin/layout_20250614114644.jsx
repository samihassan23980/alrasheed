"use client";

import AuthContextProvider, { useAuth } from "@/contexts/AuthContext";
import Sidebar from "./components/sidebar";
import Header from "./products/components/header";
import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
// import { CircularProgress } from "@nextui-org/react";
// import { useRouter } from "next/navigation";
// import { useEffect } from "react";
// import AdminLayout from "./components/AdminLayout";
export default function Layout({ children }) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const pathname = usePathname();
  const sidebarRef = useRef ()

  const toggleSidebar = () => {
    setIsSidebarOpen((prev) => !prev);
  };

  // Close sidebar on route/path change
  useEffect(() => {
    setIsSidebarOpen(false);
  }, [pathname]);

  useEffect(()=>{
    function handleClickOutsideEvent(event){
      if(sidebarRef.current && !sidebarRef?.current.contains(event.target)){
        setIsSidebarOpen(false)
      }
    }
    document.addEventListener("mousedown",handleClickOutsideEvent)
    return()=>{
      document.removeEventListener("mousedown",handleClickOutsideEvent)
    }
  },[])

  return (
    <div className="flex realtive">

      <div className="hidden md:block">
        <Sidebar />
      </div>

      {/* Mobile Sidebar */}
      <div
      ref={sidebarRef}
        className={`fixed top-0 left-0 z-50 h-full w-[230px] bg-white shadow transition-transform duration-400 ease-in-out md:hidden ${
          isSidebarOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <Sidebar />
      </div>

      {/* Main Content */}
      <section className="flex-1 flex flex-col min-h-screen">
        <Header toggleSidebar={toggleSidebar} />
        <section className="flex-1 overflow-y-auto p-4 bg-gray-100">
          {children}
        </section>
      </section>
    </div>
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