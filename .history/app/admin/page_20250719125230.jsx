"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/contexts/AuthContext";
import { getUserRole } from "@/lib/firestore/user/read";
import { LogOut, Loader2 } from "lucide-react";
import Link from "next/link";

export default function AdminPage() {
  const { user, logout } = useAuth();
  const router = useRouter();

  const [loading, setLoading] = useState(true);
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    async function checkAdmin() {
      if (!user) {
        router.push("/login");
        return;
      }

      const role = await getUserRole(user.uid);
      if (role === "admin") {
        setIsAdmin(true);
      } else {
        router.push("/not-authorized");
      }

      setLoading(false);
    }

    checkAdmin();
  }, [user]);

  if (loading) {
    return (
      <div className="flex justify-center items-center h-screen">
        <Loader2 className="animate-spin w-8 h-8 text-gray-500" />
      </div>
    );
  }

  return (
    <main className="p-6 space-y-8">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="flex items-center px-4 py-2 border rounded hover:bg-gray-100 transition"
        >
          <LogOut className="w-4 h-4 mr-2" />
          Logout
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        <div className="border rounded-xl p-6 shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold mb-2">Manage Products</h2>
          <p className="text-gray-500 mb-4">View, add, edit or delete products.</p>
          <Link href="/admin/products">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Go to Products
            </button>
          </Link>
        </div>

        <div className="border rounded-xl p-6 shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold mb-2">View Orders</h2>
          <p className="text-gray-500 mb-4">Track all customer orders.</p>
          <Link href="/admin/orders">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Go to Orders
            </button>
          </Link>
        </div>

        <div className="border rounded-xl p-6 shadow hover:shadow-md transition">
          <h2 className="text-xl font-semibold mb-2">Manage Users</h2>
          <p className="text-gray-500 mb-4">Review and manage user accounts.</p>
          <Link href="/admin/users">
            <button className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700">
              Go to Users
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
