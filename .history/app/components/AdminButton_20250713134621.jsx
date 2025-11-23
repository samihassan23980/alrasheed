"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/lib/firestore/admins/read";
import Link from "next/link";

export default function AdminButton() {
  const { user, isLoading } = useAuth();

  // ✅ Always call the hook
  const { data } = useAdmin({ email: user?.email });

  if (isLoading) return null;

  if (!user || !data) return null;

  return (
    <Link href={"/admin"}>
      <button className="text-xs font-semibold">Admin</button>
    </Link>
  );
}
