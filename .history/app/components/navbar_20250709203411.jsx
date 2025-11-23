"use client";

import Link from "next/link";
import Header from "./header";
import { Search, UserCircle2 } from "lucide-react";
import { AuthContextProvider } from "@/context/AuthContext";
import AdminButton from "./AdminButton";
import HeaderClientButtons from "./HeaderClientButtons";
import LogoutButton from "./LogoutButton";

export default function NavBar() {
  const menuList = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about-us" },
    { name: "Contact", link: "/contact-us" },
  ];

  return (
    <nav className="py-3 px-4 p-6 md:py-4 md:px-5 -mt-2 text-xs md:text-sm flex items-end justify-end">
      {/* Menu Links */}
      <div className="md:flex gap-1 font-semibold">
        {menuList.map((item) => (
          <Link key={item.name} href={item.link}>
            <button className="text-md px-4 py-2 rounded-lg hover:bg-gray-50">
              {item.name}
            </button>
          </Link>
        ))}
        <Link
          className="bg-black text-white px-5 font-bold py-1.5 rounded-full"
          href="/login"
        >
          <button>Login</button>
        </Link>
      </div>

      {/* Right Buttons */}
      <div className="flex items-center gap-1">
        {/* <AuthContextProvider>
          <AdminButton />
        </AuthContextProvider> */}

        <Link href="/search">
          <button
            title="Search Products"
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
          >
            <Search size={14} />
          </button>
        </Link>

        {/* <AuthContextProvider>
          <HeaderClientButtons />
        </AuthContextProvider> */}

        <Link href="/account">
          <button
            title="My Account"
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
          >
            <UserCircle2 size={14} />
          </button>
        </Link>

        {/* <AuthContextProvider>
          <LogoutButton />
        </AuthContextProvider> */}
      </div>
    </nav>
  );
}
