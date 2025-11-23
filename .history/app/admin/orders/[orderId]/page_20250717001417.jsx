"use client";

import { useOrder } from "@/lib/firestore/orders/read";
import { CircularProgress } from "@nextui-org/react";
import { useParams } from "next/navigation";
import ChangeOrderStatus from "./components/ChangeStatus";
import { useAuth } from "@/contexts/AuthContext";

export default function Page() {
  const { orderId } = useParams();
  const { user } = useAuth();

  // Wait until user is loaded
  if (!user?.uid) {
    return (
      <div className="flex justify-center py-48">
        <CircularProgress />
      </div>
    );
  }

  const { data: order, error, isLoading } = useOrder({
    uid: user.uid,
    orderId,
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-48">
        <CircularProgress />
      </div>
    );
  }

  if (error || !order) {
    return (
      <div className="text-center text-red-500 py-10">
        {error || "Order not found."}
      </div>
    );
  }

  // ... (rest of your order detail rendering code)
}
  const totalAmount =
    order?.checkout?.line_items?.reduce((prev, curr) => {
      const price = curr?.price_data?.unit_amount ?? 0;
      return prev + (price / 100) * curr?.quantity;
    }, 0) ?? 0;

  let address = {};
  try {
    address = JSON.parse(order?.checkout?.metadata?.address ?? "{}");
  } catch (err) {
    console.error("❌ Invalid address JSON:", err);
  }

  return (
    <main className="flex flex-col gap-4 p-5">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-semibold">Order Details</h1>
        <ChangeOrderStatus order={order} />
      </div>

      <div className="flex flex-col gap-2 border rounded-lg p-4 bg-white">
        <div className="flex flex-col gap-2">
          <div className="flex gap-3">
            <h3 className="bg-blue-100 text-blue-500 text-xs rounded-lg px-2 py-1 uppercase">
              {order?.paymentMode ?? "COD"}
            </h3>
            <h3 className="bg-green-100 text-green-500 text-xs rounded-lg px-2 py-1 uppercase">
              {order?.status ?? "pending"}
            </h3>
            <h3 className="text-green-600">Rs {totalAmount}</h3>
          </div>
          <h4 className="text-gray-600 text-xs">
            {order?.timestampCreate?.toDate?.().toString?.() || "No date"}
          </h4>
        </div>

        <div className="flex flex-col gap-3">
          {order?.checkout?.line_items?.map((product, i) => (
            <div key={i} className="flex gap-2 items-center">
              <img
                className="h-10 w-10 rounded-lg"
                src={product?.price_data?.product_data?.images?.[0]}
                alt="Product Image"
              />
              <div>
                <h1>{product?.price_data?.product_data?.name}</h1>
                <h1 className="text-gray-500 text-xs">
                  Rs {product?.price_data?.unit_amount / 100} ×{" "}
                  {product?.quantity}
                </h1>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h1 className="text-2xl font-semibold">Address</h1>
      <div className="flex flex-col gap-2 border rounded-lg p-4 bg-white">
        <table>
          <tbody>
            <tr>
              <td>Full Name</td>
              <td>{address?.fullName}</td>
            </tr>
            <tr>
              <td>Mobile</td>
              <td>{address?.mobile}</td>
            </tr>
            <tr>
              <td>Email</td>
              <td>{address?.email}</td>
            </tr>
            <tr>
              <td>Address Line 1</td>
              <td>{address?.addressLine1}</td>
            </tr>
            <tr>
              <td>City</td>
              <td>{address?.city}</td>
            </tr>
            <tr>
              <td>Notes</td>
              <td>{address?.note}</td>
            </tr>
          </tbody>
        </table>
      </div>
    </main>
  );
}
