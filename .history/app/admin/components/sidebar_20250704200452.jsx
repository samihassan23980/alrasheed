"use client";

import { auth } from "@/lib/firestore/firebase";
import { signOut } from "firebase/auth";
import {
  Cat,
  Layers2,
  LayoutDashboard,
  LibraryBig,
  LogOut,
  PackageOpen,
  ShieldCheck,
  ShoppingCart,
  Star,
  User,
} from "lucide-react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import toast from "react-hot-toast";

export default function Sidebar() {
  const router = useRouter();

  const menuList = [
    { name: "Dashboard", link: "/admin", icon: <LayoutDashboard className="h-5 w-5" /> },
    { name: "Products", link: "/admin/products", icon: <PackageOpen className="h-5 w-5" /> },
    { name: "Categories", link: "/admin/categories", icon: <Layers2 className="h-5 w-5" /> },
    { name: "Orders", link: "/admin/orders", icon: <ShoppingCart className="h-5 w-5" /> },
    { name: "Customers", link: "/admin/customers", icon: <User className="h-5 w-5" /> },
    { name: "Reviews", link: "/admin/reviews", icon: <Star className="h-5 w-5" /> },
    { name: "Collections", link: "/admin/collections", icon: <LibraryBig className="h-5 w-5" /> },
    { name: "Admins", link: "/admin/admins", icon: <ShieldCheck className="h-5 w-5" /> },
  ];

  return (
    <section className="sticky top-0 flex flex-col bg-white shadow-sm px-5 py-5 h-screen w-[230px] z-50">
      {/* Logo */}
      <Link href="/">
        <div className="flex items-center gap-3 mb-8">
          <img className="h-16 w-16 object-contain" src="/logo.png" alt="logo" />
          <div>
            <h1 className="text-xl font-extrabold uppercase text-gray-800 leading-tight">
              AL RASHEED
            </h1>
            <h2 className="text-xs italic text-gray-500 tracking-wide leading-tight">
              Clothing Brand
            </h2>
          </div>
        </div>
      </Link>

      {/* Menu */}
      <ul className="flex-1 overflow-y-auto flex flex-col gap-1">
        {menuList.map((item, key) => (
          <Tab item={item} key={key} />
        ))}
      </ul>

      {/* Logout */}
      <div className="mt-6">
        <button
          onClick={async () => {
            try {
              await toast.promise(signOut(auth), {
                error: (e) => e?.message,
                loading: "Logging out...",
                success: "Logged out successfully",
              });
              router.push("/login");
            } catch (error) {
              toast.error(error?.message);
            }
          }}
          className="flex gap-2 items-center px-3 py-2 hover:bg-indigo-50 rounded-xl w-full justify-center ease-soft-spring duration-400 transition-all"
        >
          <LogOut className="h-5 w-5" /> Logout
        </button>
      </div>
    </section>
  );
}

function Tab({ item }) {
  const pathname = usePathname();
  const isSelected = pathname === item.link;

  return (
    <Link href={item.link}>
      <li
        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-medium transition-all duration-300
          ${isSelected ? "bg-gray-200 text-black" : "hover:bg-gray-100 text-gray-700"}
        `}
      >
        {item.icon}
        {item.name}
      </li>
    </Link>
  );
}
