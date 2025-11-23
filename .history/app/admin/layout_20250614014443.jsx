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

export default function Layout({ children }) {
    const [isOpen, setIsOpen] = useState(false);
    const pathname = usePathname()
    const toogleSidebar = ()=>{
        setIsOpen(!isOpen)
    };
useEffect(()=>{
    setIsOpen(false)
},[pathname])
  return (
    <main className="flex">
        <div className="relative md:block justify-center items-center">
           <Sidebar/>
        </div>
        <div className={`fixed md:hidden 
            ${isOpen ? "translate-x-0" : "-translate-x-[260px]"}
            `}>
           <Sidebar/>
        </div>

        <section className="flex-1 flex flex-col min-h-screen">
        <Header toogleSidebar={toogleSidebar} />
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