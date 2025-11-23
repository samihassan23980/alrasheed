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
  const router = useRouter(); // add router instance

  const menuList = [
    {
      name: "Dashboard",
      link: "/admin",
      icon: <LayoutDashboard className="h-5 w-5" />,
    },
    {
      name: "Products",
      link: "/admin/products",
      icon: <PackageOpen className="h-5 w-5" />,
    },
    {
      name: "Categories",
      link: "/admin/categories",
      icon: <Layers2 className="h-5 w-5" />,
    },
    {
      name: "Orders",
      link: "/admin/orders",
      icon: <ShoppingCart className="h-5 w-5" />,
    },
    {
      name: "Customers",
      link: "/admin/customers",
      icon: <User className="h-5 w-5" />,
    },
    {
      name: "Reviews",
      link: "/admin/reviews",
      icon: <Star className="h-5 w-5" />,
    },
    {
      name: "Collections",
      link: "/admin/collections",
      icon: <LibraryBig className="h-5 w-5" />,
    },
    {
      name: "Admins",
      link: "/admin/admins",
      icon: <ShieldCheck className="h-5 w-5" />,
    },
  ];

  return (
         <section className="sticky top-0 flex flex-col gap-10 bg-white shadow-sm px-5 py-3 h-screen overflow-hidden w-[230px] z-50">
<Link href="/">
  <div className="flex items-center gap-2 py-4">
    <img
      className="h-10 w-10 object-contain"
      src="/logo.jpg"
      alt="logo"
    />
    <div className="flex flex-col">
      <div className="flex items-center gap-1">
        <h1 className="text-lg font-extrabold uppercase text-gray-800">SAAD</h1>
        <h1 className="text-lg font-extrabold uppercase text-gray-800">LALA</h1>
      </div>
      <h2 className="text-sm italic text-gray-500 tracking-wide">Clothing Brand</h2>
    </div>
  </div>
</Link>
      <ul className="flex-1 h-full overflow-y-auto flex -mt-7 flex-col gap-3">
        {menuList?.map((item, key) => {
          return <Tab item={item} key={key} />;
        })}
      </ul>

      <div className="flex justify-center">
        <button
          onClick={async () => {
            try {
              await toast.promise(signOut(auth), {
                error: (e) => e?.message,
                loading: "Logging out...",
                success: "Logged out successfully",
              });
              router.push("/login"); // redirect after successful logout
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
  const isSelected = pathname === item?.link;
  return (
    <Link href={item?.link}>
      <li
        className={`flex items-center gap-2 px-4 py-2 rounded-xl font-semibold ease-soft-spring transition-all duration-400
        ${isSelected ? "bg-gray-200 text-black" : "bg-white text-black"} 
        `}
      >
        {item?.icon} {item?.name}
      </li>
    </Link>
  );
}
