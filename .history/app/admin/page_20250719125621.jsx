"use client";

import { LogOut } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-black text-white p-6 space-y-12">
      {/* Header */}
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 border border-white rounded hover:bg-white hover:text-black transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </div>

      {/* Dashboard Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {/* Products */}
        <div className="bg-white text-black rounded-xl p-6 shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Manage Products</h2>
          <p className="text-gray-700 mb-4">View, add, edit or delete products.</p>
          <Link href="/admin/products">
            <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 transition">
              Go to Products
            </button>
          </Link>
        </div>

        {/* Orders */}
        <div className="bg-white text-black rounded-xl p-6 shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">View Orders</h2>
          <p className="text-gray-700 mb-4">Track all customer orders.</p>
          <Link href="/admin/orders">
            <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 transition">
              Go to Orders
            </button>
          </Link>
        </div>

        {/* Users */}
        <div className="bg-white text-black rounded-xl p-6 shadow hover:shadow-xl transition">
          <h2 className="text-xl font-semibold mb-2">Manage Users</h2>
          <p className="text-gray-700 mb-4">Review and manage user accounts.</p>
          <Link href="/admin/customers">
            <button className="bg-black text-white px-4 py-2 rounded hover:bg-gray-900 transition">
              Go to Users
            </button>
          </Link>
        </div>
      </div>
    </main>
  );
}
