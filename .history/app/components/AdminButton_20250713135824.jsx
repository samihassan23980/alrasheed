// Checkpoint: I'm going to help you debug this properly.

"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useEffect, useState } from "react";
import Link from "next/link";

export default function HeaderClientButtons() {
  const { user } = useAuth();
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    if (user?.email === "admin@gmail.com") {
      setIsAdmin(true);
    } else {
      setIsAdmin(false);
    }
  }, [user]);

  return (
    <div className="flex gap-4">
      {/* Always visible buttons here */}
      <Link href="/cart">
        <button className="border p-2">Cart</button>
      </Link>

      {/* Admin button only if isAdmin true */}
      {isAdmin && (
        <Link href="/admin">
          <button className="border p-2">Admin</button>
        </Link>
      )}
    </div>
  );
}
