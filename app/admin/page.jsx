"use client";

import {
  LogOut,
  LayoutGrid,
  Package,
  Users,
  Tags,
  MessageSquare,
  Folder,
} from "lucide-react";
import Link from "next/link";
import { useAuth } from "@/contexts/AuthContext";

export default function AdminPage() {
  const { logout } = useAuth();

  return (
    <main className="min-h-screen bg-white text-gray-900 px-6 py-10">
      {/* Header */}
      <header className="mb-16">
        <h1 className="text-2xl font-bold tracking-tight text-center">
          Admin Dashboard
        </h1>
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
        <DashboardCard
          href="/admin/categories"
          icon={<Tags className="w-5 h-5 text-yellow-600" />}
          title="Manage Categories"
          description="Create, edit, or delete product categories."
        />
        <DashboardCard
          href="/admin/collections"
          icon={<Folder className="w-5 h-5 text-orange-600" />}
          title="Manage Collections"
          description="Organize products into custom collections."
        />
        <DashboardCard
          href="/admin/reviews"
          icon={<MessageSquare className="w-5 h-5 text-pink-600" />}
          title="Manage Reviews"
          description="Moderate product reviews and ratings."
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
