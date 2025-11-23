
import Link from "next/link";
import { Search, UserCircle2 } from "lucide-react";
import AuthContextProvider from "@/contexts/AuthContext";
import LogoutButton from "./logoutButton";
import HeaderClientButtons from "./HeaderClientButtons";
import AdminButton from "./AdminButton";

export default function NavBar() {
  const menuList = [
    { name: "Home", link: "/" },
    { name: "About", link: "/about-us" },
    { name: "Contact", link: "/contact-us" },
  ];

  return (
        <div className=" bg-white">
    <nav className="py-3 px-4 md:py-4 md:px-5 -mt-2 text-xs md:text-sm flex justify-center items-center">
      {/* Menu Links - hidden on small screens */}
      <div className="hidden md:flex gap-2 font-semibold flex-1">
        {menuList.map((item) => (
          <Link key={item.name} href={item.link}>
            <button className="text-md px-4 py-2 rounded-lg hover:bg-gray-50">
              {item.name}
            </button>
          </Link>
        ))}
      </div>

      {/* Right Buttons */}
      <div className="flex items-center gap-1 ml-auto">
        <AuthContextProvider>
          <AdminButton />
        </AuthContextProvider>

        <Link href="/search">
          <button
            title="Search Products"
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
          >
            <Search size={14} />
          </button>
        </Link>

        <AuthContextProvider>
          <HeaderClientButtons />
        </AuthContextProvider>

        <Link href="/account">
          <button
            title="My Account"
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
          >
            <UserCircle2 size={14} />
          </button>
        </Link>

        <AuthContextProvider>
          <LogoutButton />
        </AuthContextProvider>
      </div>
    </nav>
    </div>
  );
}
