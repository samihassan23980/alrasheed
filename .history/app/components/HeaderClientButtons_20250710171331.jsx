"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useUser } from "@/lib/firestore/user/read";
import { Badge } from "@nextui-org/react";
import { ShoppingCart } from "lucide-react";
import Link from "next/link";
import useHasMounted from "@/hooks/useHasMounted";

export default function HeaderClientButtons() {
  const { user } = useAuth();
  const { data } = useUser({ uid: user?.uid });
  const hasMounted = useHasMounted();

  // Avoid rendering until after mount
  if (!hasMounted) return null;

  const cartCount = data?.carts?.length ?? 0;

  return (
    <div className="flex items-center gap-1">
      <Link href={`/cart`}>
        <div className="relative">
          {cartCount != 0 ? (
            <Badge
              variant="solid"
              size="sm"
              className="text-white bg-black text-[8px]"
              content={cartCount}
              placement="top-right"
            >
              <button
                title="My Cart"
                className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50 relative"
              >
                <ShoppingCart size={14} />
              </button>
            </Badge>
          ) : (
            <button
              title="My Cart"
              className="h-8 w-8 flex justify-center items-center rounded-full hover:bg-gray-50 relative"
            >
              <ShoppingCart size={14} />
            </button>
          )}
        </div>
      </Link>
    </div>
  );
}
