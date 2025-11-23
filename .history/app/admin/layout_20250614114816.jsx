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


  return (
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