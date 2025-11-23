"use client";

import Link from "next/link";
import { Search, UserCircle2 } from "lucide-react";

export default function NavBar() {
  const menuList = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about-us" },
    { name: "Contact", link: "/contact-us" },
  ];

  return (
    <nav className="py-3 px-4 md:py-4 md:px-5 -mt-2 text-xs md:text-sm flex items-center justify-between">
      {/* Menu Links - hidden on small screens */}
      <div className="hidden md:flex gap-2 font-semibold justify-center flex-1">
        {menuList.map((item) => (
          <Link key={item.name} href={item.link}>
            <button className="text-md px-4 py-2 rounded-lg hover:bg-gray-50">
              {item.name}
            </button>
          </Link>
        ))}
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

        {/* Login button — always visible on small screens, stays here on large too */}
        <Link
          className="bg-black text-white px-4 py-1.5 text-xs font-bold rounded-full md:hidden ml-1"
          href="/login"
        >
          <button>Login</button>
        </Link>

        {/* <AuthContextProvider>
          <LogoutButton />
        </AuthContextProvider> */}
      </div>
    </nav>
  );
}
