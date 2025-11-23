"use client";

import { LogOut, LayoutGrid, Package, Users } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Header */}
      <header className="flex items-center justify-between mb-16">
        <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-100 transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      {/* Dashboard Grid */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
        <DashboardCard
          href="/admin/products"
          icon={<Package className="w-5 h-5 text-blue-600" />}
          title="Manage Products"
          description="Add, update, or remove products in your catalog."
        />
        <DashboardCard
          href="/admin/orders"
          icon={<LayoutGrid className="w-5 h-5 text-green-600" />}
          title="View Orders"
          description="Track all incoming customer orders here."
        />
        <DashboardCard
          href="/admin/customers"
          icon={<Users className="w-5 h-5 text-purple-600" />}
          title="Manage Users"
          description="Handle customer accounts and access rights."
        />
      </section>
    </main>
  );
}

function DashboardCard({ href, icon, title, description }) {
  return (
    <Link href={href}>
      <div className="border border-gray-200 rounded-xl p-6 bg-white hover:shadow-md transition-all duration-300">
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-gray-100 rounded-md">{icon}</div>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <p className="text-gray-500 text-sm">{description}</p>
      </div>
    </Link>
  );
}
