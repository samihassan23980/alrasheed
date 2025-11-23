"use client";

import { LogOut, LayoutGrid, Package, Users } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-neutral-950 text-white p-8">
      {/* Header */}
      <header className="flex items-center justify-between mb-12">
        <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 border border-white rounded-md hover:bg-white hover:text-black transition-colors duration-200"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      {/* Grid Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        {/* Products */}
        <Link href="/admin/products" className="group">
          <div className="bg-neutral-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-neutral-800">
            <div className="flex items-center gap-4 mb-4">
              <Package className="w-6 h-6 text-white group-hover:text-gray-300" />
              <h2 className="text-xl font-semibold">Manage Products</h2>
            </div>
            <p className="text-gray-400">
              View, add, update and remove products from the store.
            </p>
          </div>
        </Link>

        {/* Orders */}
        <Link href="/admin/orders" className="group">
          <div className="bg-neutral-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-neutral-800">
            <div className="flex items-center gap-4 mb-4">
              <LayoutGrid className="w-6 h-6 text-white group-hover:text-gray-300" />
              <h2 className="text-xl font-semibold">View Orders</h2>
            </div>
            <p className="text-gray-400">
              Track and manage all customer orders in one place.
            </p>
          </div>
        </Link>

        {/* Users */}
        <Link href="/admin/customers" className="group">
          <div className="bg-neutral-900 rounded-xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 group-hover:bg-neutral-800">
            <div className="flex items-center gap-4 mb-4">
              <Users className="w-6 h-6 text-white group-hover:text-gray-300" />
              <h2 className="text-xl font-semibold">Manage Users</h2>
            </div>
            <p className="text-gray-400">
              View and manage registered users and their activity.
            </p>
          </div>
        </Link>
      </section>
    </main>
  );
}
