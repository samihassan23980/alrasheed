"use client";

import { useOrder } from "@/lib/firestore/orders/read";
import { CircularProgress } from "@nextui-org/react";
import { useParams } from "next/navigation";
import ChangeOrderStatus from "./components/ChangeStatus";
import { useAuth } from "@/contexts/AuthContext";

export default function Page() {
  const { orderId } = useParams();
  const { user } = useAuth();
  const uid = user?.uid;

  console.log("🧠 UID:", uid);
  console.log("🧠 Order ID:", orderId);

  // Only call useOrder when both uid and orderId are available
  let orderResult = { data: null, error: null, isLoading: true };

  if (uid && orderId) {
    orderResult = useOrder({ uid, orderId });
  }

  const { data: order, error, isLoading } = orderResult;

  console.log("🧾 ORDER DATA:", order);

  if (isLoading || !uid || !orderId) {
    return (
      <div className="flex justify-center py-48">
        <CircularProgress label="Loading user or orderId..." />
      </div>
    );
  }

  if (error) {
    return <div className="text-red-500">Error: {error}</div>;
  }

  if (!order) {
    return (
      <div className="text-center text-gray-500 py-48 text-lg">
        ❌ Order not found
      </div>
    );
  }

  const totalAmount = order?.checkout?.line_items?.reduce((prev, curr) => {
    return prev + (curr?.price_data?.unit_amount / 100) * curr?.quantity;
  }, 0);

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
            {order?.timestampCreate?.toDate?.()?.toString?.()}
          </h4>
        </div>

        <div className="flex flex-col gap-3">
          {order?.checkout?.line_items?.map((product, i) => (
            <div className="flex gap-2 items-center" key={i}>
              <img
                className="h-10 w-10 rounded-lg"
                src={product?.price_data?.product_data?.images?.[0]}
                alt="Product Image"
              />
              <div>
                <h1>{product?.price_data?.product_data?.name}</h1>
                <h1 className="text-gray-500 text-xs">
                  Rs {product?.price_data?.unit_amount / 100} x{" "}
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
              <td>Address</td>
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
