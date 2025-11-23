"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useUser } from "@/lib/firestore/user/read";
import { Heart, ShoppingCart } from "lucide-react";
import Link from "next/link";

export default function HeaderClientButtons() {
  const { user } = useAuth();
  const { data } = useUser({ uid: user?.uid });
  const cartCount = data?.carts?.length ?? 0;

  return (
    <div className="flex items-center gap-2">
      <div className="relative h-8 w-8">
        <Link href={`/cart`}>
          <button
            title="My Cart"
            className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50"
          >
            <ShoppingCart size={18} />
          </button>
          {cartCount > 0 && (
            <span className="absolute -top-1.5 -right-1.5 bg-black text-white text-[10px] h-4 w-4 rounded-full flex items-center justify-center leading-none">
              {cartCount}
            </span>
          )}
        </Link>
      </div>
    </div>
  );
}
