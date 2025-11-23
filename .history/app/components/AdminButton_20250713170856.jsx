"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import Link from "next/link";
import { getAdminByEmail } from "@/lib/firestore/admins/read";

export default function AdminButton() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    const checkAdminStatus = async () => {
      if (user?.email) {
        const safeEmail = user.email.toLowerCase().trim();
              console.log("📧 User Email:", user.email);
      console.log("🔒 Safe Email (for Firestore lookup):", safeEmail);

        const adminData = await getAdminByEmail(safeEmail);
        console.log("Admin Data for", safeEmail, ":", adminData);
        if (adminData) {
          setIsAdmin(true);
        } else {
          setIsAdmin(false);
        }
      } else {
        setIsAdmin(false);
      }
    };

    checkAdminStatus();
  }, [user]);

  if (!isAdmin) return null;

  return (
    <Link href="/admin">
      <button className="border p-2">Admin</button>
    </Link>
  );
}
