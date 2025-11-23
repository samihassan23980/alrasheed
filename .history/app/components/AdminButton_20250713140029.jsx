"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HeaderClientButtons() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    console.log("👤 User:", user); // Yeh check karo console mein
    if (user?.email === "admin@gmail.com") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  return (
    <div className="flex gap-4">
      <Link href="/cart">
        <button className="border p-2">Cart</button>
      </Link>

      {isAdmin && (
        <Link href="/admin">
          <button className="border p-2">Admin</button>
        </Link>
      )}
    </div>
  );
}
