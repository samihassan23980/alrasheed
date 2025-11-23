"use client";

import { LogOut, LayoutGrid, Package, Users } from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-gradient-to-br from-black via-neutral-900 to-neutral-950 text-white px-6 py-10">
      {/* Header */}
      <header className="flex items-center justify-between mb-16">
        <h1 className="text-4xl font-bold tracking-tight">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="flex items-center gap-2 px-4 py-2 border border-white rounded-lg hover:bg-white hover:text-black transition"
        >
          <LogOut className="w-4 h-4" />
          Logout
        </button>
      </header>

      {/* Dashboard Cards */}
      <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
        {/* Card Template */}
        <DashboardCard
          href="/admin/products"
          icon={<Package className="w-6 h-6" />}
          title="Manage Products"
          description="Add, update, or remove products from your store."
        />

        <DashboardCard
          href="/admin/orders"
          icon={<LayoutGrid className="w-6 h-6" />}
          title="View Orders"
          description="Track and manage all customer orders."
        />

        <DashboardCard
          href="/admin/customers"
          icon={<Users className="w-6 h-6" />}
          title="Manage Users"
          description="Manage registered users and their data."
        />
      </section>
    </main>
  );
}

function DashboardCard({ href, icon, title, description }) {
  return (
    <Link href={href} className="group">
      <div className="bg-white/5 backdrop-blur-md border border-white/10 rounded-2xl p-6 transition-all duration-300 hover:shadow-xl hover:border-white/20">
        <div className="flex items-center gap-4 mb-4 text-white group-hover:text-gray-200">
          <div className="p-2 rounded-lg bg-white/10">{icon}</div>
          <h2 className="text-lg font-semibold">{title}</h2>
        </div>
        <p className="text-sm text-gray-400 group-hover:text-gray-300">
          {description}
        </p>
      </div>
    </Link>
  );
}
