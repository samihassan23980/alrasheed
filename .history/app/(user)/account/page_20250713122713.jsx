"use client";

import { useAuth } from "@/contexts/AuthContext";
import { useOrders } from "@/lib/firestore/orders/read";
import { CircularProgress } from "@nextui-org/react";

export default function MyOrdersPage() {
  const { user, isLoading: authLoading } = useAuth();

  // Wait until auth loads
  if (authLoading) {
    return (
      <div className="flex justify-center py-48">
        <CircularProgress />
      </div>
    );
  }

  // If user not logged in
  if (!user) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-xl font-semibold">Please login to view your orders.</h1>
      </div>
    );
  }

  // Fetch orders only when user.uid is available
  const { data: orders, error, isLoading } = useOrders({ uid: user.uid });

  if (isLoading) {
    return (
      <div className="flex justify-center py-48">
        <CircularProgress />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex justify-center items-center h-[70vh]">
        <h1 className="text-red-600">Error: {error}</h1>
      </div>
    );
  }

  return (
    <main className="flex flex-col gap-4 p-5">
      <h1 className="text-2xl font-semibold">My Orders</h1>

      {/* If no orders */}
      {(!orders || orders.length === 0) && (
        <div className="flex flex-col items-center justify-center gap-3 py-11">
          <img className="h-44" src="/svgs/Empty-bro.svg" alt="No orders" />
          <h1>You have no orders!</h1>
        </div>
      )}

      {/* Orders list */}
      <div className="flex flex-col gap-3">
        {orders?.map((order, orderIndex) => {
          const totalAmount = order.checkout?.line_items?.reduce(
            (acc, item) =>
              acc + (item.price_data.unit_amount / 100) * item.quantity,
            0
          );

          return (
            <div
              key={order.id || orderIndex}
              className="flex flex-col gap-2 border rounded-lg p-4"
            >
              <div className="flex flex-wrap gap-3 items-center">
                <h3 className="text-lg font-medium">#{orderIndex + 1}</h3>
                <span className="bg-blue-100 text-blue-500 text-xs rounded-lg px-2 py-1 uppercase">
                  {order.paymentMode}
                </span>
                <span className="bg-green-100 text-green-500 text-xs rounded-lg px-2 py-1 uppercase">
                  {order.status ?? "pending"}
                </span>
                <span className="text-green-600 font-semibold">
                  ₹ {totalAmount}
                </span>
              </div>
              <p className="text-gray-600 text-xs">
                {order.timestampCreate?.toDate()?.toLocaleString()}
              </p>

              {/* Products */}
              <div className="flex flex-col gap-2">
                {order.checkout?.line_items?.map((product, index) => (
                  <div key={index} className="flex gap-2 items-center">
                    <img
                      src={product.price_data.product_data.images?.[0]}
                      alt="Product"
                      className="h-10 w-10 rounded-lg object-cover"
                    />
                    <div>
                      <h1>{product.price_data.product_data.name}</h1>
                      <p className="text-gray-500 text-xs">
                        ₹ {product.price_data.unit_amount / 100} x{" "}
                        {product.quantity}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>
    </main>
  );
}
