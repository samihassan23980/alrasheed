"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useAdmin } from "@/lib/firestore/admins/read";
import Link from "next/link";

export default function AdminButton() {
  const { user, isLoading } = useAuth();

  const { data, isLoading: adminLoading } = useAdmin({ email: user?.email });

  console.log("✅ Current User:", user);
  console.log("✅ Admin Data:", data);

  if (isLoading || adminLoading) return null;

  if (!user || !data) return null;

  return (
    <Link href={"/admin"}>
      <button className="text-xs font-semibold">Admin</button>
    </Link>
  );
}
